"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { ChatDemo } from "@/components/demo"
import { HandoverDemo } from "@/components/demo/scenarios"
import { ShopifyIcon, PostNordIcon } from "@/components/demo/event-cards"
import type { ActivityEvent } from "@/components/demo/types"

interface ConversationMessage {
  sender: "customer" | "wilmo"
  text: string
  timestamp?: string
  isDraft?: boolean
}

interface DanishConversation {
  category: string
  title: string
  description: string
  messages: ConversationMessage[]
  requiresHumanReview?: boolean
}

const danishConversations: Record<string, DanishConversation> = {
  Shipping: {
    category: "Shipping",
    title: "Sporing af ordre",
    description: "AI finder automatisk ordren i Shopify, henter tracking fra fragtfirmaet og giver real-time leveringsstatus.",
    messages: [
      {
        sender: "customer",
        text: "Hej, hvor er min ordre? Jeg bestilte i sidste uge men har ikke modtaget den endnu.",
        timestamp: "10:23",
      },
      {
        sender: "wilmo",
        text: "Hej! Jeg hjælper dig gerne med at spore din ordre. Kan du dele dit ordrenummer?",
        timestamp: "10:23",
      },
      {
        sender: "customer",
        text: "Ja, det er #12345",
        timestamp: "10:24",
      },
      {
        sender: "wilmo",
        text: "Tak! Jeg har fundet din ordre #12345. Den blev afsendt d. 15. januar via Postnord. Her er dit trackingnummer: [TRACKING-123456]. Din pakke er i øjeblikket undervejs og forventes at ankomme d. 18. januar. Du kan følge den i realtid her: [tracking link]. Er der andet jeg kan hjælpe med?",
        timestamp: "10:24",
      },
    ],
  },
  "Return Requests": {
    category: "Return Requests",
    title: "Returnering og refusion",
    description: "AI guider kunden gennem returprocessen, genererer returlabel og behandler refusion automatisk.",
    messages: [
      {
        sender: "customer",
        text: "Hej, jeg vil gerne returnere trøjen fra ordre #67890. Den passer ikke - den er for lille.",
        timestamp: "14:15",
      },
      {
        sender: "wilmo",
        text: "Det er jeg ked af at høre. Jeg har fundet din ordre #67890 og kan bekræfte at varen er berettiget til returnering inden for vores 30-dages politik.\n\nJeg har genereret en forudbetalt returlabel til dig - den er sendt til din email. Her er hvad du skal gøre:\n\n1. Pak trøjen i den originale emballage\n2. Sæt returlabelen på ydersiden\n3. Aflever den hos et Postnord udleveringssted\n\nNår vi modtager din returnering, behandler vi din refusion på 669 kr. inden for 3-5 hverdage.\n\nEr der andet jeg kan hjælpe med?",
        timestamp: "14:15",
      },
    ],
  },
  "Product Defect": {
    category: "Product Defect",
    title: "Beskadiget vare",
    description: "AI håndterer fejlrapporter, anmoder om billeder ved behov og behandler automatisk ombytning eller refusion.",
    messages: [
      {
        sender: "customer",
        text: "Min ordre #11111 er ankommet beskadiget. Glasvasen er helt smadret. Her er et billede:",
        timestamp: "11:42",
      },
      {
        sender: "customer",
        text: "[Billede af beskadiget vare vedhæftet]",
        timestamp: "11:42",
      },
      {
        sender: "wilmo",
        text: "Jeg er virkelig ked af at se din glasvase er ankommet beskadiget - det er absolut ikke acceptabelt.\n\nJeg har gennemgået dit billede og ordre #11111. Jeg behandler en fuld refusion på 562 kr. til din oprindelige betalingsmetode lige nu. Du bør se den på din konto inden for 3-5 hverdage.\n\nDu behøver ikke returnere den beskadigede vare - bortskaf den venligst sikkert.\n\nJeg undskylder oprigtigt for denne oplevelse. Er der andet jeg kan hjælpe med?",
        timestamp: "11:43",
      },
    ],
  },
  "Order Edits": {
    category: "Order Edits",
    title: "Ændring af ordre",
    description: "AI kan ændre ordrer, opdatere leveringsadresser, tilføje varer eller ændre leveringspræferencer før afsendelse.",
    messages: [
      {
        sender: "customer",
        text: "Jeg har lige afgivet ordre #22222 men kom til at skrive forkert leveringsadresse. Kan I ændre den til: Nørrebrogade 42, 2200 København N?",
        timestamp: "15:20",
      },
      {
        sender: "wilmo",
        text: "Selvfølgelig! Jeg har fundet din ordre #22222 og opdateret leveringsadressen til:\n\nNørrebrogade 42\n2200 København N\n\nDa din ordre endnu ikke er afsendt, vil den blive sendt til denne nye adresse. Du modtager en bekræftelsesmail med de opdaterede oplysninger.\n\nEr der andet jeg kan hjælpe med?",
        timestamp: "15:20",
      },
    ],
  },
  "Pre-Sales": {
    category: "Pre-Sales",
    title: "Produktinformation",
    description: "AI besvarer produktspørgsmål, giver specifikationer og tilgængelighed, og hjælper kunder med at træffe informerede købsbeslutninger.",
    messages: [
      {
        sender: "customer",
        text: "Hej, jeg er interesseret i Nordic Wool Sweater. Kan I fortælle mig om størrelser og materialer?",
        timestamp: "09:15",
      },
      {
        sender: "wilmo",
        text: "Hej! Jeg hjælper dig gerne med information om vores Nordic Wool Sweater. Den er lavet af 100% økologisk merinould, tilgængelig i størrelser XS til XXL. Pasformen er regular/standard, og vi anbefaler at gå en størrelse op hvis du foretrækker en løsere pasform. Den kan maskinvaskes på skåneprogram.\n\nVil du vide mere om farver, priser eller andet?",
        timestamp: "09:15",
      },
      {
        sender: "customer",
        text: "Hvilke farver findes den i?",
        timestamp: "09:16",
      },
      {
        sender: "wilmo",
        text: "Nordic Wool Sweater findes i fire farver: Natural Beige, Charcoal Gray, Forest Green og Ocean Blue. Alle farver er på lager lige nu. Skal jeg hjælpe dig med at afgive en ordre?",
        timestamp: "09:16",
      },
    ],
  },
  "In Stock Questions": {
    category: "In Stock Questions",
    title: "Lagerstatus",
    description: "AI tjekker real-time lagerbeholdning på tværs af lagre og giver præcis lagerstatus.",
    messages: [
      {
        sender: "customer",
        text: "Er Vintage Leather Jacket i størrelse L stadig på lager?",
        timestamp: "16:30",
      },
      {
        sender: "wilmo",
        text: "Lad mig tjekke vores aktuelle lagerbeholdning for dig. Et øjeblik...",
        timestamp: "16:30",
      },
      {
        sender: "wilmo",
        text: "Gode nyheder! Vintage Leather Jacket i størrelse L er på lager med 5 stk. tilgængelige. Den er klar til afsendelse og ankommer typisk inden for 3-5 hverdage. Skal jeg hjælpe dig med at afgive en ordre?",
        timestamp: "16:31",
      },
    ],
  },
  "Cancel Order": {
    category: "Cancel Order",
    title: "Annullering af ordre",
    description: "AI annullerer automatisk ordrer i Shopify når det anmodes, behandler refusioner og sender bekræftelsesmails.",
    messages: [
      {
        sender: "customer",
        text: "Jeg skal have annulleret min ordre #33333.",
        timestamp: "13:10",
      },
      {
        sender: "wilmo",
        text: "Jeg har fundet din ordre #33333. Da den endnu ikke er afsendt, kan jeg annullere den med det samme. Jeg har behandlet annulleringen og din refusion vil blive overført til din oprindelige betalingsmetode inden for 3-5 hverdage. Du modtager en bekræftelsesmail om lidt.\n\nEr der andet jeg kan hjælpe med?",
        timestamp: "13:10",
      },
    ],
  },
  "Not handled by Autopilot": {
    category: "Not handled by Autopilot",
    title: "AI-assisteret menneskelig gennemgang",
    description: "Ved komplekse sager der kræver menneskelig vurdering, udarbejder AI et svarudkast baseret på kontekst. Agenten gennemgår og klikker send.",
    requiresHumanReview: true,
    messages: [
      {
        sender: "customer",
        text: "Jeg er ekstremt frustreret. Jeg har været loyal kunde i 5 år og mine sidste tre ordrer har alle haft problemer. Først en forsinket levering, så en beskadiget vare, og nu har jeg modtaget forkert størrelse. Jeg vil have fuld refusion for alle tre ordrer plus kompensation for min tid og frustration.",
        timestamp: "14:45",
      },
      {
        sender: "wilmo",
        text: "Jeg forstår fuldstændig din frustration, og jeg undskylder oprigtigt for rækken af problemer du har oplevet. Som værdsat 5-årig kunde er dette absolut ikke den oplevelse du fortjener.\n\nJeg har gennemgået din konto og kan bekræfte problemerne med dine sidste tre ordrer. Her er hvad jeg gerne vil tilbyde:\n\n• Fuld refusion for ordre #44444 (forkert størrelse) - 599 kr.\n• 20% butikskredit for ordre #44443 og #44442 som goodwill kompensation - 240 kr.\n• Gratis express fragt på dine næste 3 ordrer\n\nVil denne løsning fungere for dig? Jeg vil sikre mig at vi genopretter din tillid til os.",
        timestamp: "14:45",
        isDraft: true,
      },
    ],
  },
}

function textToHtml(text: string): string {
  return text
    .split('\n\n')
    .map(p => `<p>${p.replace(/\n/g, '<br/>')}</p>`)
    .join('')
}

function getChatDemoProps(category: string, conversation: DanishConversation) {
  const customerMessages = conversation.messages.filter(m => m.sender === 'customer')
  const wilmoMessages = conversation.messages.filter(m => m.sender === 'wilmo' && !m.isDraft)

  const firstCustomer = customerMessages[0]
  const mainResponse = wilmoMessages.find(m => m.text.length > 100) || wilmoMessages[wilmoMessages.length - 1]

  const activityEventsByCategory: Record<string, ActivityEvent[]> = {
    Shipping: [
      {
        id: 'customer',
        title: 'Identificerer kunde',
        subtitle: 'kunde@example.com',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Identificerer kunde', type: 'customer' as const, details: [], customerName: 'Kunde', customerEmail: 'kunde@example.com', totalOrders: 3, totalSpent: '1.752 kr.' },
      },
      {
        id: 'order',
        title: 'Henter ordre',
        subtitle: 'Ordre #12345',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Henter ordre', type: 'order' as const, details: [], orderNumber: '#12345', orderStatus: 'Betalt', fulfillmentStatus: 'Afsendt', orderDate: '15. jan 2026', orderTotal: '669 kr.' },
      },
      {
        id: 'track',
        title: 'Sporer forsendelse',
        subtitle: 'Postnord - Undervejs',
        icon: PostNordIcon,
        iconBg: true,
        pulse: true,
        eventData: { title: 'Sporer forsendelse', type: 'tracking' as const, details: [], trackingNumber: 'TRACKING-123456', carrier: 'Postnord', trackingStatus: 'IN_TRANSIT' },
      },
    ],
    "Return Requests": [
      {
        id: 'customer',
        title: 'Identificerer kunde',
        subtitle: 'kunde@example.com',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Identificerer kunde', type: 'customer' as const, details: [], customerName: 'Kunde', customerEmail: 'kunde@example.com', totalOrders: 5, totalSpent: '3.172 kr.' },
      },
      {
        id: 'order',
        title: 'Henter ordre',
        subtitle: 'Ordre #67890',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Henter ordre', type: 'order' as const, details: [], orderNumber: '#67890', orderStatus: 'Betalt', fulfillmentStatus: 'Leveret', orderDate: '10. jan 2026', orderTotal: '669 kr.' },
      },
      {
        id: 'return',
        title: 'Opretter returlabel',
        subtitle: 'Postnord forudbetalt label',
        icon: PostNordIcon,
        iconBg: true,
        pulse: true,
        eventData: { title: 'Opretter returlabel', type: 'generic' as const, details: [{ label: 'Returpolitik', value: 'Inden for 30 dage' }, { label: 'Label', value: 'Genereret' }, { label: 'Fragtfirma', value: 'Postnord' }] },
      },
    ],
    "Product Defect": [
      {
        id: 'customer',
        title: 'Identificerer kunde',
        subtitle: 'kunde@example.com',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Identificerer kunde', type: 'customer' as const, details: [], customerName: 'Kunde', customerEmail: 'kunde@example.com', totalOrders: 2, totalSpent: '1.335 kr.' },
      },
      {
        id: 'order',
        title: 'Henter ordre',
        subtitle: 'Ordre #11111',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Henter ordre', type: 'order' as const, details: [], orderNumber: '#11111', orderStatus: 'Betalt', fulfillmentStatus: 'Leveret', orderDate: '12. jan 2026', orderTotal: '562 kr.' },
      },
      {
        id: 'refund',
        title: 'Behandler refusion',
        subtitle: '562 kr. til original betaling',
        icon: ShopifyIcon,
        iconBg: true,
        pulse: true,
        eventData: { title: 'Behandler refusion', type: 'generic' as const, details: [{ label: 'Beløb', value: '562 kr.' }, { label: 'Metode', value: 'Original betaling' }, { label: 'Tidslinje', value: '3-5 hverdage' }] },
      },
    ],
    "Order Edits": [
      {
        id: 'customer',
        title: 'Identificerer kunde',
        subtitle: 'kunde@example.com',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Identificerer kunde', type: 'customer' as const, details: [], customerName: 'Kunde', customerEmail: 'kunde@example.com', totalOrders: 4, totalSpent: '2.340 kr.' },
      },
      {
        id: 'order',
        title: 'Henter ordre',
        subtitle: 'Ordre #22222',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Henter ordre', type: 'order' as const, details: [], orderNumber: '#22222', orderStatus: 'Betalt', fulfillmentStatus: 'Ikke afsendt', orderDate: '18. jan 2026', orderTotal: '712 kr.' },
      },
      {
        id: 'edit',
        title: 'Opdaterer leveringsadresse',
        subtitle: 'Nørrebrogade 42, København',
        icon: ShopifyIcon,
        iconBg: true,
        pulse: true,
        eventData: { title: 'Opdaterer leveringsadresse', type: 'generic' as const, details: [{ label: 'Felt', value: 'Leveringsadresse' }, { label: 'Ny adresse', value: 'Nørrebrogade 42, 2200 København N' }] },
      },
    ],
    "Pre-Sales": [
      {
        id: 'product',
        title: 'Henter produkt',
        subtitle: 'Nordic Wool Sweater',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Henter produkt', type: 'generic' as const, details: [{ label: 'Produkt', value: 'Nordic Wool Sweater' }, { label: 'Materiale', value: '100% Merinould' }] },
      },
      {
        id: 'inventory',
        title: 'Tjekker lagerbeholdning',
        subtitle: 'Alle størrelser på lager',
        icon: ShopifyIcon,
        iconBg: true,
        pulse: true,
        eventData: { title: 'Tjekker lagerbeholdning', type: 'generic' as const, details: [{ label: 'XS-M', value: 'På lager' }, { label: 'L-XXL', value: 'På lager' }] },
      },
    ],
    "In Stock Questions": [
      {
        id: 'product',
        title: 'Henter produkt',
        subtitle: 'Vintage Leather Jacket',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Henter produkt', type: 'generic' as const, details: [{ label: 'Produkt', value: 'Vintage Leather Jacket' }] },
      },
      {
        id: 'inventory',
        title: 'Tjekker lagerbeholdning',
        subtitle: 'Størrelse L: 5 på lager',
        icon: ShopifyIcon,
        iconBg: true,
        pulse: true,
        eventData: { title: 'Tjekker lagerbeholdning', type: 'generic' as const, details: [{ label: 'Størrelse L', value: '5 stk.' }, { label: 'Status', value: 'På lager' }] },
      },
    ],
    "Cancel Order": [
      {
        id: 'customer',
        title: 'Identificerer kunde',
        subtitle: 'kunde@example.com',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Identificerer kunde', type: 'customer' as const, details: [], customerName: 'Kunde', customerEmail: 'kunde@example.com', totalOrders: 3, totalSpent: '2.002 kr.' },
      },
      {
        id: 'order',
        title: 'Henter ordre',
        subtitle: 'Ordre #33333',
        icon: ShopifyIcon,
        iconBg: true,
        eventData: { title: 'Henter ordre', type: 'order' as const, details: [], orderNumber: '#33333', orderStatus: 'Betalt', fulfillmentStatus: 'Ikke afsendt', orderDate: '18. jan 2026', orderTotal: '967 kr.' },
      },
      {
        id: 'cancel',
        title: 'Annullerer ordre',
        subtitle: 'Ordre annulleret, refusion startet',
        icon: ShopifyIcon,
        iconBg: true,
        pulse: true,
        eventData: { title: 'Annullerer ordre', type: 'order' as const, details: [], orderNumber: '#33333', orderStatus: 'Annulleret', orderDate: '18. jan 2026', orderTotal: '967 kr.' },
      },
    ],
  }

  const DEFAULT_ACTIVITY_EVENTS = [
    {
      id: 'customer',
      title: 'Identificerer kunde',
      subtitle: 'kunde@example.com',
      icon: ShopifyIcon,
      iconBg: true,
      eventData: { title: 'Identificerer kunde', type: 'customer' as const, details: [], customerName: 'Kunde', customerEmail: 'kunde@example.com', totalOrders: 5, totalSpent: '3.172 kr.' },
    },
    {
      id: 'process',
      title: `Behandler forespørgsel`,
      subtitle: 'Analyserer henvendelse',
      icon: ShopifyIcon,
      iconBg: true,
      pulse: true,
      eventData: { title: `Behandler forespørgsel`, type: 'generic' as const, details: [{ label: 'Kategori', value: category }] },
    },
  ]

  const expandedEventsByCategory: Record<string, Array<{ id: string; title: string; icon: typeof ShopifyIcon; iconBg: boolean; summary: string; eventData: any }>> = {
    Shipping: [
      { id: 'track', title: 'Sporer forsendelse', icon: PostNordIcon, iconBg: true, summary: 'Postnord - Forventet 18. jan', eventData: { title: 'Sporer forsendelse', type: 'tracking' as const, details: [], trackingNumber: 'TRACKING-123456', carrier: 'Postnord', trackingStatus: 'IN_TRANSIT' } },
    ],
    "Return Requests": [
      { id: 'return', title: 'Opretter returlabel', icon: PostNordIcon, iconBg: true, summary: 'Postnord forudbetalt label genereret', eventData: { title: 'Opretter returlabel', type: 'generic' as const, details: [{ label: 'Politik', value: '30-dages retur' }, { label: 'Fragtfirma', value: 'Postnord' }] } },
    ],
    "Product Defect": [
      { id: 'refund', title: 'Behandler refusion', icon: ShopifyIcon, iconBg: true, summary: '562 kr. refusion startet', eventData: { title: 'Behandler refusion', type: 'generic' as const, details: [{ label: 'Beløb', value: '562 kr.' }] } },
    ],
    "Order Edits": [
      { id: 'edit', title: 'Opdaterer leveringsadresse', icon: ShopifyIcon, iconBg: true, summary: 'Adresse opdateret', eventData: { title: 'Opdaterer leveringsadresse', type: 'generic' as const, details: [{ label: 'Ny adresse', value: 'Nørrebrogade 42, København' }] } },
    ],
    "Pre-Sales": [
      { id: 'product', title: 'Henter produktinfo', icon: ShopifyIcon, iconBg: true, summary: 'Nordic Wool Sweater detaljer', eventData: { title: 'Henter produktinfo', type: 'generic' as const, details: [{ label: 'Produkt', value: 'Nordic Wool Sweater' }] } },
    ],
    "In Stock Questions": [
      { id: 'inventory', title: 'Tjekker lagerbeholdning', icon: ShopifyIcon, iconBg: true, summary: 'Størrelse L: 5 stk. tilgængelige', eventData: { title: 'Tjekker lagerbeholdning', type: 'generic' as const, details: [{ label: 'Lager', value: '5 stk.' }] } },
    ],
    "Cancel Order": [
      { id: 'cancel', title: 'Annullerer ordre', icon: ShopifyIcon, iconBg: true, summary: 'Ordre #33333 annulleret', eventData: { title: 'Annullerer ordre', type: 'order' as const, details: [], orderNumber: '#33333', orderStatus: 'Annulleret', orderDate: '18. jan 2026', orderTotal: '967 kr.' } },
    ],
  }

  const DEFAULT_EXPANDED_EVENTS = [
    { id: 'process', title: `Behandler ${category.toLowerCase()}`, icon: ShopifyIcon, iconBg: true, summary: `Håndterer ${category.toLowerCase()} forespørgsel`, eventData: { title: `Behandler ${category.toLowerCase()}`, type: 'generic' as const, details: [{ label: 'Kategori', value: category }] } },
  ]

  return {
    customerName: 'Kunde',
    customerMessage: textToHtml(firstCustomer?.text || ''),
    agentMessage: textToHtml(mainResponse?.text || ''),
    duration: '24s',
    height: '560px',
    expandedEvents: expandedEventsByCategory[category] || DEFAULT_EXPANDED_EVENTS,
    activityEvents: activityEventsByCategory[category] || DEFAULT_ACTIVITY_EVENTS,
  }
}

interface DanishConversationDialogProps {
  category: string | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function DanishConversationDialog({ category, open, onOpenChange }: DanishConversationDialogProps) {
  if (!category) return null

  const conversation = danishConversations[category]

  if (!conversation) return null

  const isHumanReview = conversation.requiresHumanReview

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="6xl" className="w-[95vw] max-h-[90vh] flex flex-col rounded-sm p-0 gap-0 overflow-hidden">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-border shrink-0">
          <DialogTitle className="text-2xl font-serif font-medium">{conversation.title}</DialogTitle>
          <DialogDescription className="text-sm mt-2 text-muted-foreground">{conversation.description}</DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-hidden">
          {isHumanReview ? (
            <HandoverDemo variant="email" height="560px" />
          ) : (
            <ChatDemo {...getChatDemoProps(category, conversation)} />
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
