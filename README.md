# 🤖 AI Appointment Booking System

An AI-powered Appointment Booking System built using **HTML, CSS, JavaScript, n8n, Groq AI, Google Calendar, Google Meet, and Gmail**.

## ✨ Features

- 📅 Appointment Booking Form
- 🤖 AI understands natural language meeting requests
- 📆 Automatically creates Google Calendar events
- 🎥 Automatically generates a Google Meet link
- 📧 Sends a professional HTML confirmation email
- ✅ Shows a success message after booking
- ⚡ Powered by n8n automation workflows

## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript
- n8n
- Groq AI
- Google Calendar API
- Gmail API

## 🔄 Workflow

```text
User Form
     ↓
Webhook (n8n)
     ↓
Edit Fields
     ↓
AI Agent (Groq)
     ↓
Code Node
     ↓
Google Calendar
     ↓
Google Meet
     ↓
Gmail
     ↓
Response to User
```

## 🚀 How to Run

1. Clone this repository.
2. Open `index.html` in your browser.
3. Import the n8n workflow.
4. Configure Groq, Google Calendar, and Gmail credentials.
5. Update the webhook URL in `script.js`.
6. Start booking appointments.

## 📸 Demo

- AI extracts meeting details
- Calendar event is created
- Google Meet link is generated
- Confirmation email is sent automatically

## 👨‍💻 Author

**Shiva Sharma**
