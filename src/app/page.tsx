'use client';

import { useState, useEffect, useRef, type FormEvent } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Send, Trash2, BrainCircuit } from 'lucide-react';
import { continueConversation, type Message } from '@/ai/flows/continue-conversation';
import { generateInitialPrompt } from '@/ai/flows/generate-initial-prompt';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const fetchInitialPrompt = async () => {
      setIsLoading(true);
      try {
        const { prompt } = await generateInitialPrompt();
        setMessages([{ role: 'model', content: prompt }]);
      } catch (error) {
        console.error('Failed to fetch initial prompt:', error);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not start a conversation. Please refresh the page.',
        });
        setMessages([{ role: 'model', content: 'Hello! How can I help you today?' }]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchInitialPrompt();
  }, [toast]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    const newMessages = [...messages, userMessage];
    
    setMessages(newMessages);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      const { response } = await continueConversation({ history: messages, prompt: currentInput });
      setMessages(prev => [...prev, { role: 'model', content: response }]);
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: "Sorry, I couldn't get a response. Please try again.",
      });
      setMessages(prev => [...prev.slice(0, -1)]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = async () => {
    setMessages([]);
    setIsLoading(true);
    try {
      const { prompt } = await generateInitialPrompt();
      setMessages([{ role: 'model', content: prompt }]);
    } catch (error) {
      console.error('Failed to fetch initial prompt:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not start a new conversation. Please refresh the page.',
      });
      setMessages([{ role: 'model', content: 'Hello! How can I help you today?' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex h-full items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl h-full flex flex-col shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between border-b">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/20 rounded-full">
              <BrainCircuit className="h-6 w-6 text-accent" />
            </div>
            <CardTitle className="font-headline text-xl">Gemini Chat</CardTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={handleClear} disabled={isLoading} aria-label="Clear conversation">
            <Trash2 className="h-5 w-5" />
          </Button>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden p-0">
          <ScrollArea className="h-full">
            <div className="p-6 space-y-6">
              {messages.map((message, index) => (
                <div key={index} className={`flex items-start gap-3 text-sm ${message.role === 'user' ? 'justify-end' : ''}`}>
                  {message.role === 'model' && (
                    <Avatar className="h-8 w-8 border">
                      <AvatarFallback className="bg-accent text-accent-foreground">
                        <BrainCircuit className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div className={`rounded-lg px-4 py-3 max-w-[85%] whitespace-pre-wrap shadow-sm ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                    {message.content}
                  </div>
                  {message.role === 'user' && (
                    <Avatar className="h-8 w-8 border">
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && messages[messages.length-1]?.role === 'user' && (
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8 border">
                    <AvatarFallback className="bg-accent text-accent-foreground">
                      <BrainCircuit className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="rounded-lg px-4 py-3 bg-muted shadow-sm">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 bg-foreground/50 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="h-2 w-2 bg-foreground/50 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="h-2 w-2 bg-foreground/50 rounded-full animate-bounce"></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter className="p-4 border-t">
          <form onSubmit={handleSend} className="flex w-full items-center space-x-2">
            <Input
              id="message"
              placeholder="Type your message..."
              className="flex-1"
              autoComplete="off"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={isLoading || !input.trim()} aria-label="Send message">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </main>
  );
}
