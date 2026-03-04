export interface ConversationMessage {
  sender: "customer" | "wilmo"
  text: string
  timestamp?: string
  isDraft?: boolean
}

export interface ConversationExample {
  category: string
  title: string
  description: string
  messages: ConversationMessage[]
  requiresHumanReview?: boolean
}

export const conversationExamples: Record<string, ConversationExample> = {
  Shipping: {
    category: "Shipping",
    title: "Order Status Inquiry",
    description: "AI automatically looks up order in Shopify, finds tracking from carriers, and provides real-time delivery status.",
    messages: [
      {
        sender: "customer",
        text: "Hi, where is my order? I ordered last week but haven't received it yet.",
        timestamp: "10:23 AM",
      },
      {
        sender: "wilmo",
        text: "Hello! I'd be happy to help you track your order. Could you please share your order number?",
        timestamp: "10:23 AM",
      },
      {
        sender: "customer",
        text: "Sure, it's #12345",
        timestamp: "10:24 AM",
      },
      {
        sender: "wilmo",
        text: "Thank you! I've found your order #12345. It was shipped on January 15th via Postnord. Here's your tracking number: [TRACKING-123456]. Your package is currently in transit and expected to arrive by January 18th. You can track it in real-time using this link: [tracking link]. Is there anything else you'd like to know about your delivery?",
        timestamp: "10:24 AM",
      },
      {
        sender: "customer",
        text: "Perfect, thanks! That's exactly what I needed.",
        timestamp: "10:25 AM",
      },
      {
        sender: "wilmo",
        text: "You're welcome! If you need any further assistance, just let me know. Have a great day!",
        timestamp: "10:25 AM",
      },
    ],
  },
  "Return Requests": {
    category: "Return Requests",
    title: "Return and Refund Request",
    description: "AI guides customers through the return process, generates return labels, and processes refunds automatically.",
    messages: [
      {
        sender: "customer",
        text: "Hi, I'd like to return the sweater from order #67890. It doesn't fit properly - it's too small.",
        timestamp: "2:15 PM",
      },
      {
        sender: "wilmo",
        text: "I'm sorry to hear the sweater doesn't fit. I've found your order #67890 and can confirm the item is eligible for return within our 30-day policy.\n\nI've generated a prepaid return label for you - it's been sent to your email. Here's what to do next:\n\n1. Pack the sweater in its original packaging\n2. Attach the return label to the outside\n3. Drop it off at any Postnord location\n\nOnce we receive your return, we'll process your refund of €89.00 within 3-5 business days to your original payment method.\n\nIs there anything else I can help you with?",
        timestamp: "2:15 PM",
      },
      {
        sender: "customer",
        text: "That was so easy! Thank you!",
        timestamp: "2:16 PM",
      },
      {
        sender: "wilmo",
        text: "You're welcome! You'll receive an email confirmation once your refund is processed. Have a wonderful day!",
        timestamp: "2:16 PM",
      },
    ],
  },
  "Product Defect": {
    category: "Product Defect",
    title: "Damaged Item Report",
    description: "AI handles defect reports, requests photos when needed, and automatically processes replacements or refunds.",
    messages: [
      {
        sender: "customer",
        text: "My order #11111 arrived damaged. The glass vase is completely shattered. Here's a photo:",
        timestamp: "11:42 AM",
      },
      {
        sender: "customer",
        text: "[Photo of damaged item attached]",
        timestamp: "11:42 AM",
      },
      {
        sender: "wilmo",
        text: "I'm so sorry to see your glass vase arrived damaged - that's definitely not acceptable.\n\nI've reviewed your photo and order #11111. I'm processing a full refund of €75.00 to your original payment method right now. You should see it in your account within 3-5 business days.\n\nNo need to return the damaged item - please dispose of it safely.\n\nAgain, I sincerely apologize for this experience. Is there anything else I can help you with?",
        timestamp: "11:43 AM",
      },
      {
        sender: "customer",
        text: "Wow, that was fast! Thank you so much!",
        timestamp: "11:44 AM",
      },
      {
        sender: "wilmo",
        text: "You're very welcome! You'll receive a refund confirmation email shortly. If you need anything else, don't hesitate to reach out.",
        timestamp: "11:44 AM",
      },
    ],
  },
  "Order Edits": {
    category: "Order Edits",
    title: "Order Modification Request",
    description: "AI can modify orders, update shipping addresses, add items, or change delivery preferences before shipment.",
    messages: [
      {
        sender: "customer",
        text: "I just placed order #22222 but realized I put in the wrong shipping address. Can you update it to: Nørrebrogade 42, 2200 København N?",
        timestamp: "3:20 PM",
      },
      {
        sender: "wilmo",
        text: "Of course! I've found your order #22222 and updated the shipping address to:\n\nNørrebrogade 42\n2200 København N\n\nSince your order hasn't shipped yet, it will be sent to this new address. You'll receive a confirmation email shortly with the updated details.\n\nIs there anything else you'd like me to help you with?",
        timestamp: "3:20 PM",
      },
      {
        sender: "customer",
        text: "That's perfect, thank you!",
        timestamp: "3:21 PM",
      },
      {
        sender: "wilmo",
        text: "You're welcome! Your order will be on its way soon. Have a great day!",
        timestamp: "3:21 PM",
      },
    ],
  },
  "Pre-Sales": {
    category: "Pre-Sales",
    title: "Product Information Inquiry",
    description: "AI answers product questions, provides specifications, availability, and helps customers make informed purchase decisions.",
    messages: [
      {
        sender: "customer",
        text: "Hi, I'm interested in the Nordic Wool Sweater. Can you tell me about the sizing and materials?",
        timestamp: "9:15 AM",
      },
      {
        sender: "wilmo",
        text: "Hello! I'd be happy to help you with information about our Nordic Wool Sweater. It's made from 100% organic merino wool, available in sizes XS through XXL. The fit is regular/standard, and we recommend sizing up if you prefer a looser fit. It's machine washable on gentle cycle. Would you like to know about colors, pricing, or anything else?",
        timestamp: "9:15 AM",
      },
      {
        sender: "customer",
        text: "What colors are available?",
        timestamp: "9:16 AM",
      },
      {
        sender: "wilmo",
        text: "The Nordic Wool Sweater is available in four colors: Natural Beige, Charcoal Gray, Forest Green, and Ocean Blue. All colors are currently in stock. Would you like me to help you place an order?",
        timestamp: "9:16 AM",
      },
      {
        sender: "customer",
        text: "Yes, I'd like the Forest Green in size M.",
        timestamp: "9:17 AM",
      },
      {
        sender: "wilmo",
        text: "Great choice! I can help you with that. Here's a direct link to add the Nordic Wool Sweater in Forest Green, size M to your cart: [product link]. If you have any questions during checkout, feel free to ask!",
        timestamp: "9:17 AM",
      },
    ],
  },
  "In Stock Questions": {
    category: "In Stock Questions",
    title: "Stock Availability Check",
    description: "AI checks real-time inventory across warehouses via Smartpack integration and provides accurate stock status.",
    messages: [
      {
        sender: "customer",
        text: "Is the Vintage Leather Jacket in size L still available?",
        timestamp: "4:30 PM",
      },
      {
        sender: "wilmo",
        text: "Let me check our current inventory for you. One moment...",
        timestamp: "4:30 PM",
      },
      {
        sender: "wilmo",
        text: "Good news! The Vintage Leather Jacket in size L is currently in stock with 5 units available. It's ready to ship and will typically arrive within 3-5 business days. Would you like me to help you place an order?",
        timestamp: "4:31 PM",
      },
      {
        sender: "customer",
        text: "Perfect! Yes, I'd like to order it.",
        timestamp: "4:32 PM",
      },
      {
        sender: "wilmo",
        text: "Excellent! Here's the direct link to add it to your cart: [product link]. If you need any assistance during checkout, I'm here to help!",
        timestamp: "4:32 PM",
      },
    ],
  },
  "Cancel Order": {
    category: "Cancel Order",
    title: "Order Cancellation",
    description: "AI automatically cancels orders in Shopify when requested, processes refunds, and sends confirmation emails.",
    messages: [
      {
        sender: "customer",
        text: "I need to cancel my recent order, please.",
        timestamp: "1:10 PM",
      },
      {
        sender: "wilmo",
        text: "I can help you cancel your order. Could you please provide your order number?",
        timestamp: "1:10 PM",
      },
      {
        sender: "customer",
        text: "Order #33333",
        timestamp: "1:11 PM",
      },
      {
        sender: "wilmo",
        text: "I've found your order #33333. Since it hasn't shipped yet, I can cancel it immediately. I've processed the cancellation and your refund will be issued to your original payment method within 3-5 business days. You'll receive a confirmation email shortly. Is there anything else I can help you with?",
        timestamp: "1:11 PM",
      },
      {
        sender: "customer",
        text: "That's great, thank you!",
        timestamp: "1:12 PM",
      },
      {
        sender: "wilmo",
        text: "You're welcome! We hope to serve you again in the future. Have a wonderful day!",
        timestamp: "1:12 PM",
      },
    ],
  },
  "Not handled by Autopilot": {
    category: "Not handled by Autopilot",
    title: "AI-Assisted Human Review",
    description: "For complex cases requiring human judgment, AI drafts a response based on context. The agent simply reviews and clicks send.",
    requiresHumanReview: true,
    messages: [
      {
        sender: "customer",
        text: "I'm extremely frustrated. I've been a loyal customer for 5 years and my last three orders have all had issues. First a late delivery, then a damaged item, and now I received the wrong size. I want a full refund for all three orders plus compensation for my time and frustration.",
        timestamp: "2:45 PM",
      },
      {
        sender: "wilmo",
        text: "I completely understand your frustration, and I sincerely apologize for the series of issues you've experienced. As a valued 5-year customer, this is absolutely not the experience you deserve.\n\nI've reviewed your account and can confirm the issues with your last three orders. Here's what I'd like to offer:\n\n• Full refund for order #44444 (wrong size) - 599 DKK\n• 20% store credit for orders #44443 and #44442 as goodwill compensation - 240 DKK\n• Free express shipping on your next 3 orders\n\nWould this resolution work for you? I want to make sure we restore your confidence in us.",
        timestamp: "2:45 PM",
        isDraft: true,
      },
    ],
  },
}
