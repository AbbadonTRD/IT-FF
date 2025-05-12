// server/index.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { Resend } from "resend";

const app = express();
const resend = new Resend("re_jkxjNar2_BCJunwgE8Tdn8LqR3JAUoz19"); // Replace with your real key

app.use(cors());
app.use(bodyParser.json());

app.post("/send-email", async (req, res) => {
  const { name, email, problemType, date, timeSlot, serviceType } = req.body;

  try {
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "Terminbestätigung",
      html: `<p>Hallo ${name},</p>
             <p>Ihr Termin für <strong>${problemType}</strong> (${serviceType}) am <strong>${date}</strong> um <strong>${timeSlot}</strong> wurde angefragt.</p>
             <p>Wir melden uns bald bei Ihnen.</p>
             <br/>
             <br/>
             <i>Freundliche Grüsse</i><br/>
             <b>IT-Frauenfeld</b>
             `,
    });

    res.status(200).json({ success: email });
  } catch (err) {
    console.error("Email sending error:", err);
    res.status(500).json({ success: false, error: "Failed to send email" });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
