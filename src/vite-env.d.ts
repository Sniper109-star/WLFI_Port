/// <reference types="vite/client" />

declare module "*.jpg" {
  const content: string;
  export default content;
}

declare module "*.jpeg" {
  const content: string;
  export default content;
}

declare module "*.png" {
  const content: string;
  export default content;
}

declare module "*.svg" {
  const content: string;
  export default content;
}

declare module "*.webp" {
  const content: string;
  export default content;
}

interface Window {
  Tawk_API?: {
    maximize?: () => void;
    minimize?: () => void;
    toggle?: () => void;
    popup?: () => void;
    showWidget?: () => void;
    hideWidget?: () => void;
    toggleVisibility?: () => void;
    getStatus?: () => "online" | "away" | "offline" | undefined;
    isChatMaximized?: () => boolean;
    isChatMinimized?: () => boolean;
    isChatHidden?: () => boolean;
    isChatOngoing?: () => boolean;
    setAttributes?: (
      attributes: Record<string, any>,
      callback?: (error?: Error) => void
    ) => void;
    addEvent?: (
      eventName: string,
      metadata?: Record<string, any>,
      callback?: (error?: Error) => void
    ) => void;
    addTags?: (
      tags: string[],
      callback?: (error?: Error) => void
    ) => void;
    removeTags?: (
      tags: string[],
      callback?: (error?: Error) => void
    ) => void;
    visitor?: {
      name?: string;
      email?: string;
      hash?: string;
      [key: string]: any;
    };
    onLoad?: () => void;
    onStatusChange?: (status: string) => void;
    onChatMessageVisitor?: (message: string) => void;
    onChatMessageAgent?: (message: string) => void;
    onChatStarted?: () => void;
    onChatEnded?: () => void;
    [key: string]: any;
  };
  Tawk_LoadStart?: Date;
}

