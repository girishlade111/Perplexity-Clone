import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bot, User } from "lucide-react";

type ChatAvatarProps = {
  role: "user" | "assistant";
};

export function ChatAvatar({ role }: ChatAvatarProps) {
  if (role === "user") {
    return (
      <Avatar className="h-8 w-8">
        <AvatarFallback>
          <User className="h-5 w-5" />
        </AvatarFallback>
      </Avatar>
    );
  }

  return (
    <Avatar className="h-8 w-8 bg-primary text-primary-foreground">
      <AvatarFallback>
        <Bot className="h-5 w-5" />
      </AvatarFallback>
    </Avatar>
  );
}
