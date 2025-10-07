"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "./ui/separator"
import { Bot, Cloudy, Database, FileText, Folder, Github, Mail, FileSpreadsheet, Zap } from "lucide-react"
import { ScrollArea } from "./ui/scroll-area"

const VercelIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="12,2 2,22 22,22" fill="currentColor"/>
  </svg>
)

const NetlifyIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 8.5V15.5L12 22L22 15.5V8.5L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M16.5 6L7.5 18" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M22 8.5L12 15.5L2 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
)

const SupabaseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 14.25l8-4.5 8 4.5"/>
        <path d="M4 9.25l8-4.5 8 4.5"/>
        <path d="M4 19.25l8-4.5 8 4.5"/>
    </svg>
)

const StripeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 1024 1024" fill="currentColor">
        <path d="M962 369.584c-12.032-13.44-106.752-113.152-192-96.512-42.496 8.32-72.704 36.352-108.8 69.12-65.024 57.856-124.672 110.592-224.256 94.72-94.72-15.36-150.016-83.2-226.304-144.384-59.904-48.128-119.296-88.576-190.464-80.384-36.864 4.096-64.512 24.064-84.48 45.568-20.992 22.528-29.184 52.224-22.016 83.456 12.288 53.76 96.768 111.616 186.368 93.696 38.4-7.68 67.072-30.72 102.4-58.88 61.44-48.128 117.248-93.184 209.92-78.336 93.184 14.848 152.064 82.176 227.328 143.36 62.976 49.664 121.856 91.136 195.072 83.456 46.592-4.608 77.824-29.696 99.328-54.272 23.552-26.624 32.256-60.928 23.552-92.672zM928.512 607.232c-12.032-13.44-106.752-113.152-192-96.512-42.496 8.32-72.704 36.352-108.8 69.12-65.024 57.856-124.672 110.592-224.256 94.72-94.72-15.36-150.016-83.2-226.304-144.384-59.904-48.128-119.296-88.576-190.464-80.384-36.864 4.096-64.512 24.064-84.48 45.568-20.992 22.528-29.184 52.224-22.016 83.456 12.288 53.76 96.768 111.616 186.368 93.696 38.4-7.68 67.072-30.72 102.4-58.88 61.44-48.128 117.248-93.184 209.92-78.336 93.184 14.848 152.064 82.176 227.328 143.36 62.976 49.664 121.856 91.136 195.072 83.456 46.592-4.608 77.824-29.696 99.328-54.272 23.552-26.624 32.256-60.928 23.552-92.672z"/>
    </svg>
)

const BitbucketIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M2.684 2.871C2.336 2.923 2.043 3.22 2.003 3.571L.001 21.429c-.049.444.254.838.694.887l18.667-2.133a.803.803 0 00.749-.695l2.859-17.283c.049-.296-.065-.591-.295-.775s-.52-.25-.804-.15L2.684 2.871zM9.957 16.142h-3.23l-1.1-6.286h5.368l-1.038 6.286zm7.23-1.018l-1.12 6.398-3.249-.371-1.049-6.398h5.418z"/>
    </svg>
)

const NotionIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14.469 5.333H8.354v13.333h1.25V9.937l4.375 9.729h.99L19.667 5.333h-1.042l-3.5 7.854-3.5-7.854H14.47zM4.333 5.333h2.708v13.333H4.333V5.333z"/>
    </svg>
)

const AirtableIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" >
    <path d="M3 17l9 4 9-4" />
    <path d="M3 12l9 4 9-4" />
    <path d="M12 2L3 7l9 4 9-4-9-9z" />
  </svg>
);

const FacebookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v7.024C18.343 21.128 22 16.991 22 12z"/>
    </svg>
);

const TwitterIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231L18.244 2.25zM17.5 19.5h1.5l-6.52-8.775L6.5 4.5h-1.5l6.52 8.775L17.5 19.5z"/>
    </svg>
);

const LinkedInIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
);


export function SettingsDialog({ children }: { children: React.React.Node }) {
  const { theme, setTheme } = useTheme()
  const [font, setFont] = React.useState("inter")

  React.useEffect(() => {
    document.body.classList.remove("font-inter", "font-roboto-mono", "font-lora", "font-work-sans", "font-space-mono")
    document.body.classList.add(`font-${font}`)
  }, [font])

  const handleExport = () => {
    // Placeholder for chat export functionality
    alert("Exporting chat...")
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            Customize the application to your preferences.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[70vh] pr-6">
          <div className="grid gap-6 py-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="dark-mode" className="font-medium">
                Dark Mode
              </Label>
              <Switch
                id="dark-mode"
                checked={theme === "dark"}
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <Label htmlFor="font-style" className="font-medium">
                Font Style
              </Label>
              <Select value={font} onValueChange={setFont}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select font" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="inter">Inter</SelectItem>
                  <SelectItem value="roboto-mono">Roboto Mono</SelectItem>
                  <SelectItem value="lora">Lora</SelectItem>
                  <SelectItem value="work-sans">Work Sans</SelectItem>
                  <SelectItem value="space-mono">Space Mono</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <Label className="font-medium">
                Export Chat
              </Label>
              <Button variant="outline" onClick={handleExport}>
                Export
              </Button>
            </div>
            <Separator />
            <div>
              <Label className="font-medium">Connect Apps</Label>
              <p className="text-sm text-muted-foreground pt-1">
                  Connect your favorite apps to extend ProdigyAI's capabilities.
              </p>
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 pt-4">
                  <AppConnectionCard name="Google Drive" icon={<Folder className="h-6 w-6"/>} />
                  <AppConnectionCard name="One Drive" icon={<Cloudy className="h-6 w-6"/>} />
                  <AppConnectionCard name="Gmail" icon={<Mail className="h-6 w-6"/>} />
                  <AppConnectionCard name="Google Sheets" icon={<FileSpreadsheet className="h-6 w-6"/>} />
                  <AppConnectionCard name="Airtable" icon={<AirtableIcon />} />
                  <AppConnectionCard name="Google Docs" icon={<FileText className="h-6 w-6"/>} />
                  <AppConnectionCard name="GitHub" icon={<Github className="h-6 w-6"/>} />
                  <AppConnectionCard name="Vercel" icon={<VercelIcon />} />
                  <AppConnectionCard name="Netlify" icon={<NetlifyIcon />} />
                  <AppConnectionCard name="Firebase" icon={<Bot className="h-6 w-6"/>} />
                  <AppConnectionCard name="Supabase" icon={<SupabaseIcon />} />
                  <AppConnectionCard name="Razorpay" icon={<Zap className="h-6 w-6"/>} />
                  <AppConnectionCard name="Stripe" icon={<StripeIcon />} />
                  <AppConnectionCard name="Bitbucket" icon={<BitbucketIcon />} />
                  <AppConnectionCard name="pCloud" icon={<Cloudy className="h-6 w-6"/>} />
                  <AppConnectionCard name="Icedrive" icon={<Database className="h-6 w-6"/>} />
                  <AppConnectionCard name="Notion" icon={<NotionIcon />} />
                  <AppConnectionCard name="Facebook" icon={<FacebookIcon />} />
                  <AppConnectionCard name="Twitter/X" icon={<TwitterIcon />} />
                  <AppConnectionCard name="LinkedIn" icon={<LinkedInIcon />} />
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}


function AppConnectionCard({ name, icon }: { name: string, icon?: React.React.Node }) {
    const [connected, setConnected] = React.useState(false);

    return (
        <div className="flex flex-col items-center justify-center p-4 border rounded-lg gap-2 text-center">
            <div className="text-muted-foreground">{icon || <Zap className="h-6 w-6"/>}</div>
            <p className="text-sm font-medium">{name}</p>
            <Button 
                variant={connected ? 'secondary' : 'outline'} 
                size="sm"
                onClick={() => setConnected(!connected)}
            >
                {connected ? 'Disconnect' : 'Connect'}
            </Button>
        </div>
    )
}
