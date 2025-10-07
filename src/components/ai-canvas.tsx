import * as React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ChatAvatar } from "./chat-avatar";

type AICanvasProps = {
    children: React.React.Node;
};

export function AICanvas({ children }: AICanvasProps) {
  return (
    <Card className="bg-card/50">
      <CardHeader className="flex flex-row items-center gap-4 pb-2">
        <ChatAvatar role="assistant" />
        <p className="font-semibold">Girish AI</p>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
}
