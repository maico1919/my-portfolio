export const projects = [
  {
    id: "car-scraper",
    title: "Car Market Scraper",
    // ... other fields
    flow: [
      { step: "01", label: "Request Orchestration", desc: "Headless browser sessions with proxy rotation." },
      { step: "02", label: "DOM Interaction", desc: "Handling lazy-loading and AJAX for vehicle cards." },
      { step: "03", label: "Pattern Extraction", desc: "Isolating VIN, Price, and Mileage via RegEx." },
      { step: "04", label: "Normalization", desc: "Cleaning strings and converting currency to integers." },
      { step: "05", label: "Market Analysis", desc: "Flagging deals below market average price." }
    ]
  },
  {
    id: "auto-lead-gen",
    title: "Lead Gen Engine",
    // ... other fields
    flow: [
      { step: "01", label: "Webhook Ingestion", desc: "Monitoring Typeform/FB Lead Ads for new entries." },
      { step: "02", label: "AI Enrichment", desc: "Using GPT-4 to research the lead's company website." },
      { step: "03", label: "CRM Delivery", desc: "Pushing qualified leads directly to GoHighLevel/Slack." }
    ]
  },
  {
  id: "ai-chatbot",
  title: "AI Agent",
  role: "AI Engineer",
  description: "Developed a context-aware conversational agent deployed across WhatsApp, Telegram and Web. It uses RAG (Retrieval-Augmented Generation) to answer business-specific questions and execute tasks like booking appointments autonomously.",
  tech: ["OpenAI", "Vector Databases", "Make.com", "Twilio", "LangChain"],
  flow: [
    { step: "01", label: "Intent Recognition", desc: "Incoming messages are parsed using LLMs to identify user intent and extract key entities (dates, names, services)." },
    { step: "02", label: "Knowledge Retrieval", desc: "The system queries a Vector Database (RAG) to pull relevant business documentation, ensuring the AI never 'hallucinates' facts." },
    { step: "03", label: "Context Management", desc: "Maintains a sliding-window memory of the conversation to handle multi-turn dialogues and follow-up questions naturally." },
    { step: "04", label: "Action Triggering", desc: "If the user intent requires action (like booking), the bot triggers external APIs to update calendars or CRMs in real-time." },
    { step: "05", label: "Sentiment Routing", desc: "Monitors user frustration levels; if sentiment drops below a threshold, the bot automatically handshakes the chat to a human agent." }
  ]
},
];