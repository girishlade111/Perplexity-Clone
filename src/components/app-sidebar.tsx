"use client";

import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Plus, MessageSquareText, Settings, User, Trash2 } from "lucide-react";
import type { Conversation } from "@/lib/types";
import { SettingsDialog } from "@/components/settings-dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

type AppSidebarProps = {
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  onClearHistory: () => void;
};

export function AppSidebar({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewChat,
  onClearHistory,
}: AppSidebarProps) {
  return (
    <Sidebar side="left" collapsible="icon" className="border-r">
      <SidebarHeader>
        <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-primary pl-2 group-data-[collapsible=icon]:hidden">Girish AI</h2>
            <SidebarTrigger />
        </div>
        <Button 
          variant="outline" 
          className="w-full justify-start gap-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:w-auto" 
          onClick={onNewChat}
        >
            <Plus className="h-4 w-4" />
            <span className="group-data-[collapsible=icon]:hidden">New Chat</span>
        </Button>
      </SidebarHeader>

      <SidebarContent>
        <ScrollArea className="flex-grow">
          <SidebarMenu>
            {conversations.map((convo) => (
              <SidebarMenuItem key={convo.id}>
                <SidebarMenuButton
                  onClick={() => onSelectConversation(convo.id)}
                  isActive={activeConversationId === convo.id}
                  className="w-full justify-start"
                  tooltip={convo.title}
                >
                  <MessageSquareText />
                  <span>{convo.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </ScrollArea>
      </SidebarContent>

      <SidebarFooter>
        <Separator className="my-2" />
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton className="w-full justify-start" tooltip="Profile">
                    <User />
                    <span>Profile</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SettingsDialog>
                    <SidebarMenuButton className="w-full justify-start" tooltip="Settings">
                        <Settings />
                        <span>Settings</span>
                    </SidebarMenuButton>
                </SettingsDialog>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <SidebarMenuButton className="w-full justify-start" variant="ghost" tooltip="Clear History">
                        <Trash2 />
                        <span>Clear History</span>
                    </SidebarMenuButton>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your chat history and remove your data from our servers.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={onClearHistory}>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
