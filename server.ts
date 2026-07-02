import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

// Load .env.example fallback values if they are defined and not preset in process.env
try {
  const envExamplePath = path.join(process.cwd(), ".env.example");
  if (fs.existsSync(envExamplePath)) {
    const exampleConfig = dotenv.parse(fs.readFileSync(envExamplePath));
    for (const key in exampleConfig) {
      const val = exampleConfig[key];
      if (val && val !== "MY_GEMINI_API_KEY" && val !== "MY_APP_URL") {
        if (!process.env[key] || process.env[key] === "") {
          process.env[key] = val;
          console.log(`Loaded fallback env variable: ${key} = ${key === "SMTP_PASS" ? "********" : val}`);
        }
      }
    }
  }
} catch (e) {
  console.error("Failed to parse .env.example for fallback env: ", e);
}

// Ensure Gemini Client is only configured when the API key is present
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  } else {
    console.warn("GEMINI_API_KEY is not defined in the environment. AI features will be disabled.");
  }
} catch (error) {
  console.error("Failed to initialize Google Gen AI client:", error);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // AI Counsel Assistant Chat Endpoint
  app.post("/api/chat", async (req, res) => {
    const { messages } = req.body;
    
    if (!ai) {
      return res.status(503).json({
        error: "AI service is currently unavailable. No GEMINI_API_KEY provided in Settings > Secrets."
      });
    }

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages array provided." });
    }

    try {
      // Map frontend messages into Gemini chat format
      // Format prompt for Gemini model
      const systemInstruction = 
        "You are the Official AI Travel & Visa Counselor at 'iTravel Premium Services', a leading, premium travel consultancy headquartered in Nairobi, Kenya (on Woodvale Grove, Westlands).\n" +
        "Your mission is to guide prospective travelers and student applicants regarding visa categories, document requirements, and global travel consultations with great precision.\n\n" +
        "Your tone should be:\n" +
        "- Extremely professional, authoritative yet warm, helpful, and optimistic.\n" +
        "- Clear and structured, utilizing bullets, bold items, and neat margins.\n" +
        "- Honest. If a requirement is mandatory, emphasize it clearly (e.g., bank statements, birth certificates, travel insurance).\n\n" +
        "You provide general consultation for countries like:\n" +
        "- USA (B1/B2 Visitor, F1 Student, Transit)\n" +
        "- UK (Standard Visitor, Student)\n" +
        "- Schengen States (France, Germany, Italy, Spain, etc.)\n" +
        "- Canada (visitor, study, work)\n" +
        "- Morocco (e-visa, sticker tourism)\n" +
        "- Turkey (E-visa / sticker)\n" +
        "- Dubai/UAE (30-day, 90-day tourist)\n" +
        "- South Africa, Australia, and Gulf Countries\n\n" +
        "Highlight your office address briefly if asked: iTravel Premium Services, 4th Floor, Fortis Tower, Woodvale Grove, Westlands, Nairobi, Kenya. Suggest that for custom mock scheduling, booking appointments, or review of financial assets, users can use iTravel's interactive tools on the dashboard.";

      // We translate the last few messages for a clean chat context
      const promptText = messages
        .slice(-6)
        .map((m) => `${m.role === "user" ? "Client" : "Counselor"}: ${m.content}`)
        .join("\n") + "\nCounselor:";

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const responseText = response.text || "I apologize, but I am unable to generate a response at this moment. Please double check that all documents are gathered or connect with our human advisors on +254 740 001 002.";
      return res.json({ response: responseText });
    } catch (error: any) {
      console.error("Error calling Gemini API:", error);
      return res.status(500).json({ 
        error: "Failed to communicate with AI Counselor. Please make sure your GEMINI_API_KEY is configured." 
      });
    }
  });

  // AI-Powered Visa Eligibility Assessment Endpoint
  app.post("/api/visa-assessment", async (req, res) => {
    const { destination, visaType, income, purpose, employment, travelHistory, supportAssets } = req.body;

    if (!ai) {
      return res.status(503).json({
        error: "AI service is currently unavailable. No GEMINI_API_KEY provided in Settings > Secrets."
      });
    }

    try {
      const assessmentPrompt = 
        `Conduct a rigorous visa eligibility evaluation for the following applicant background:\n` +
        `- Current Destination Selected: ${destination || "Schengen States"}\n` +
        `- Intended Visa Subcategory: ${visaType || "Tourist Visa"}\n` +
        `- Reported Monthly Average Revenue/Income: ${income || "KES 150,000 / USD 1,150"}\n` +
        `- Primary Purpose of Travel: ${purpose || "Tourism / Holiday"}\n` +
        `- Current Employment Status: ${employment || "Employed"}\n` +
        `- Historic Travel Record: ${travelHistory || "No previous travel outside East Africa"}\n` +
        `- Provided Support Assets: ${Array.isArray(supportAssets) ? supportAssets.join(", ") : "None specified"}\n\n` +
        `Respond strictly in a JSON object with this precise scheme (it must be valid parseable JSON):\n` +
        `{\n` +
        `  "probability": "Low" | "Medium" | "StrongType",\n` +
        `  "score": number (0 to 100 representing confidence score),\n` +
        `  "observations": ["observation 1", "observation 2", ...],\n` +
        `  "risks": ["risk metric 1", "risk metric 2", ...],\n` +
        `  "recommendations": ["re-strengthening strategy 1", "re-strengthening strategy 2", ...],\n` +
        `  "requiredChecklist": ["document 1 required for this country", "document 2 required", ...]\n` +
        `}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: assessmentPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              probability: { type: Type.STRING, description: "Low, Medium, or Strong evaluation" },
              score: { type: Type.INTEGER, description: "Percentage score of success likelihood (0 to 100)" },
              observations: { type: Type.ARRAY, items: { type: Type.STRING } },
              risks: { type: Type.ARRAY, items: { type: Type.STRING } },
              recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
              requiredChecklist: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["probability", "score", "observations", "risks", "recommendations", "requiredChecklist"],
          },
          temperature: 0.3,
        }
      });

      const parsedData = JSON.parse(response.text || "{}");
      return res.json(parsedData);
    } catch (error) {
      console.error("Error in visa assessment API:", error);
      return res.status(500).json({ error: "Failed to compile AI background profile assessment." });
    }
  });

  // Submit Inquiry Endpoint (Sends email to techanalyst41@gmail.com)
  app.post("/api/submit-inquiry", async (req, res) => {
    try {
      const { type, data } = req.body || {}; // type can be "contact" or "visa"

      const smtpHost = process.env.SMTP_HOST || process.env.MAIL_HOST || "mail.ilearn-global.com";
      const smtpPort = parseInt(process.env.SMTP_PORT || process.env.MAIL_PORT || "587", 10);
      const smtpUser = process.env.SMTP_USER || process.env.MAIL_USERNAME || "support@ilearn-global.com";
      const smtpPass = process.env.SMTP_PASS || process.env.MAIL_PASSWORD;
      const fromAddress = process.env.MAIL_FROM_ADDRESS || smtpUser;
      const fromName = process.env.MAIL_FROM_NAME || "iTravel Premium Services";

      const targetEmail = process.env.NOTIFICATION_RECIPIENT_EMAIL || process.env.NOTIFICATION_RECIPIENT || "itravel@ilearn-global.com";

      // Verify if SMTP is actually configured with non-placeholder passwords
      const isSmtpConfigured = !!(
        smtpUser && 
        smtpPass && 
        smtpPass !== "YOUR_SMTP_PASSWORD" && 
        smtpPass !== "YOUR_MAIL_PASSWORD" && 
        smtpPass !== "YOUR_PASSWORD" &&
        smtpPass !== "YOUR_SMTP_PASS"
      );

      let emailSubject = "";
      let emailHtml = "";

      if (type === "contact") {
        const { name, email, phone, service, countryOfChoice, message } = data || {};
        emailSubject = `[iTravel Inquiry] - ${service ? service.toUpperCase() : "GENERAL CONTACT"} - ${name || "Unknown Applicant"}`;
        emailHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; color: #334155;">
            <h2 style="color: #023b6d; margin-top: 0; text-transform: uppercase; font-size: 20px; border-bottom: 2px solid #ff4f01; padding-bottom: 8px;">New Portal Inquiry Received</h2>
            <p style="font-size: 14px; line-height: 1.5; color: #64748b;">A visitor has submitted a new service inquiry on the iTravel platform:</p>
            
            <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; width: 140px; color: #1e293b;">Full Name:</td>
                <td style="padding: 8px 0; color: #475569;">${name || "N/A"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #1e293b;">Email Address:</td>
                <td style="padding: 8px 0; color: #475569;"><a href="mailto:${email}" style="color: #ff4f01; text-decoration: none;">${email || "N/A"}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #1e293b;">Phone Number:</td>
                <td style="padding: 8px 0; color: #475569;">${phone || "N/A"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #1e293b;">Service Preferred:</td>
                <td style="padding: 8px 0; color: #023b6d; font-weight: 600;">${service || "N/A"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #1e293b;">Country of Choice:</td>
                <td style="padding: 8px 0; color: #023b6d; font-weight: 600;">${countryOfChoice || "N/A"}</td>
              </tr>
            </table>

            <div style="margin-top: 20px; background-color: #f8fafc; border-left: 4px solid #023b6d; padding: 12px 16px; border-radius: 0 8px 8px 0;">
              <p style="margin: 0 0 6px 0; font-size: 13px; color: #023b6d; text-transform: uppercase; letter-spacing: 0.5px; font-weight: bold;">Message Details:</p>
              <p style="margin: 0; font-size: 13px; line-height: 1.6; white-space: pre-wrap; color: #334155;">${message || "No comments written."}</p>
            </div>
            
            <footer style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8; text-align: center;">
              iTravel Platform Automation Gateway • Nairobi Headquarters
            </footer>
          </div>
        `;
      } else {
        const { id, applicantName, email, phone, passportNumber, destination, visaType, notes, files } = data || {};
        emailSubject = `[iTravel Visa Application] - ${id || "NEW"} - ${destination ? destination.toUpperCase() : "GENERAL"} - ${applicantName || "Unknown"}`;
        
        const filesList = Array.isArray(files) 
          ? files.map((f: any) => `<li>📁 <strong>${f.type || "File"}:</strong> ${f.name || "None"} ${f.uploaded ? "✅ (Ready)" : "❌ (Not Uploaded)"}</li>`).join("")
          : "No files logged.";

        emailHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; color: #334155;">
            <h2 style="color: #023b6d; margin-top: 0; text-transform: uppercase; font-size: 20px; border-bottom: 2px solid #ff4f01; padding-bottom: 8px;">New Visa Application Dossier Received</h2>
            <p style="font-size: 14px; line-height: 1.5; color: #64748b;">A vetting case has been completed by an applicant on the iTravel platform:</p>
            
            <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; width: 140px; color: #1e293b;">Tracking ID:</td>
                <td style="padding: 8px 0; color: #ff4f01; font-weight: bold;">${id || "N/A"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #1e293b;">Applicant Name:</td>
                <td style="padding: 8px 0; color: #475569;">${applicantName || "N/A"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #1e293b;">Email Address:</td>
                <td style="padding: 8px 0; color: #475569;"><a href="mailto:${email}" style="color: #023b6d; text-decoration: none;">${email || "N/A"}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #1e293b;">Phone Number:</td>
                <td style="padding: 8px 0; color: #475569;">${phone || "N/A"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #1e293b;">Passport Number:</td>
                <td style="padding: 8px 0; color: #475569; font-family: monospace; font-size: 13px;">${passportNumber || "N/A"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #1e293b;">Destination:</td>
                <td style="padding: 10px 0; color: #023b6d; font-weight: bold; font-size: 14px;">✈️ ${destination || "N/A"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #1e293b;">Visa Type:</td>
                <td style="padding: 8px 0; color: #475569;">${visaType || "N/A"}</td>
              </tr>
            </table>

            <div style="margin-top: 18px; background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 12px 16px; border-radius: 8px;">
              <p style="margin: 0 0 6px 0; font-size: 12px; color: #023b6d; text-transform: uppercase; font-weight: bold;">Aggregated Dossier Documents:</p>
              <ul style="margin: 0; padding-left: 20px; font-size: 13px; line-height: 1.6; color: #334155;">
                ${filesList}
              </ul>
            </div>

            <div style="margin-top: 16px; background-color: #fafaf9; border-left: 4px solid #ff4f01; padding: 12px 16px; border-radius: 0 8px 8px 0;">
              <p style="margin: 0 0 6px 0; font-size: 12px; color: #ff4f01; text-transform: uppercase; font-weight: bold;">Applicant Extra Notes:</p>
              <p style="margin: 0; font-size: 13px; line-height: 1.5; white-space: pre-wrap; color: #44403c;">${notes || "No extra comments."}</p>
            </div>
            
            <footer style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8; text-align: center;">
              iTravel Platform Application Gateway • Nairobi Headquarters
            </footer>
          </div>
        `;
      }

      // Return success IMMEDIATELY to prevent client-side network timeouts on cPanel or blocked outgoing SMTP ports.
      // The email dispatch is done asynchronously in the background.
      res.json({ 
        success: true, 
        message: "Your inquiry has been successfully registered on the server. Notification transmission has been scheduled."
      });

      if (isSmtpConfigured) {
        // Execute nodemailer dispatch asynchronously
        (async () => {
          try {
            const transporter = nodemailer.createTransport({
              host: smtpHost,
              port: smtpPort,
              secure: smtpPort === 465,
              auth: {
                user: smtpUser,
                pass: smtpPass
              },
              connectionTimeout: 10000, // 10 seconds timeout
              greetingTimeout: 10000,   // 10 seconds timeout
              socketTimeout: 15000,     // 15 seconds timeout
              tls: {
                rejectUnauthorized: false // Bypass SSL verification errors which are common on cPanel/local environments
              }
            });

            await transporter.sendMail({
              from: `"${fromName}" <${fromAddress || smtpUser}>`,
              to: targetEmail,
              subject: emailSubject,
              html: emailHtml
            });

            console.log(`[SMTP SUCCESS] Asynchronously sent inquiry email notification to ${targetEmail} via ${smtpHost}`);
          } catch (err: any) {
            console.error(`[SMTP ERROR] Asynchronous mail dispatch failed to ${targetEmail}:`, err.message);
            console.log("\n======================== [SMTP FAILBACK LOG] ========================");
            console.log(`TO: ${targetEmail}`);
            console.log(`FROM: "${fromName}" <${fromAddress}>`);
            console.log(`SUBJECT: ${emailSubject}`);
            console.log("---------------------------------------------------------------------");
            console.log("PAYLOAD DATA:", JSON.stringify(data, null, 2));
            console.log("=====================================================================\n");
          }
        })();
      } else {
        console.log(`[SMTP SKIPPED] No SMTP_USER / MAIL_USERNAME configured. Falling back to local logging.`);
        console.log("\n======================== [LOCAL EMAIL INQUIRY RECORD] ========================");
        console.log(`TO: ${targetEmail}`);
        console.log(`SUBJECT: ${emailSubject}`);
        console.log("------------------------------------------------------------------------------");
        console.log("PAYLOAD DATA:", JSON.stringify(data, null, 2));
        console.log("==============================================================================\n");
      }
    } catch (error: any) {
      console.error("Error in submit-inquiry endpoint:", error);
      res.status(500).json({ 
        success: false, 
        error: `Inquiry registered locally on the server container, but failed to deliver notification. Details: ${error?.message || error}` 
      });
    }
  });

  // SMTP Status Checker Endpoint
  app.get("/api/smtp-status", (req, res) => {
    const smtpUser = process.env.SMTP_USER || process.env.MAIL_USERNAME || "support@ilearn-global.com";
    const smtpPass = process.env.SMTP_PASS || process.env.MAIL_PASSWORD;
    const recipient = process.env.NOTIFICATION_RECIPIENT_EMAIL || process.env.NOTIFICATION_RECIPIENT || "itravel@ilearn-global.com";
    
    // Check if it's a real set of credentials or just fallback placeholder values
    const isSmtpConfigured = !!(
      smtpUser && 
      smtpPass && 
      smtpPass !== "YOUR_SMTP_PASSWORD" && 
      smtpPass !== "YOUR_MAIL_PASSWORD" && 
      smtpPass !== "YOUR_PASSWORD" &&
      smtpPass !== "YOUR_SMTP_PASS"
    );

    res.json({
      configured: isSmtpConfigured,
      user: smtpUser || null,
      host: process.env.SMTP_HOST || process.env.MAIL_HOST || "mail.ilearn-global.com",
      port: process.env.SMTP_PORT || process.env.MAIL_PORT || "587",
      recipient: recipient
    });
  });

  // Client Static Files and Dev/Prod Router
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting in Development Mode - serving Vite middleware...");
    
    // Dynamically import dev plugins to keep them out of production start paths
    // and resolve them in memory to prevent Windows tsx absolute path load bugs
    const reactPlugin = (await import("@vitejs/plugin-react")).default;
    const tailwindPlugin = (await import("@tailwindcss/vite")).default;

    const vite = await createViteServer({
      configFile: false, // Prevents Vite from parsing/loading vite.config.ts natively (avoids ERR_INVALID_URL_SCHEME under tsx on Windows)
      server: { 
        middlewareMode: true,
        port: 3000,
        host: "0.0.0.0",
        allowedHosts: true,
      },
      appType: "spa",
      resolve: {
        alias: {
          "@": path.resolve(process.cwd(), "./src"),
        },
      },
      plugins: [
        reactPlugin(),
        tailwindPlugin(),
      ],
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting in Production Mode - serving compiled build...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`iTravel Premium Services server is live on http://localhost:${PORT}`);
  });
}

startServer();
