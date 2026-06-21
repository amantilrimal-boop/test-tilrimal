import { useState, useEffect } from "react";
import { useLang } from "@/lib/lang-context.tsx";
import { toast } from "sonner";
import { Mail, Trash2, Eye } from "lucide-react";
import { fetchMessages, markMessageRead, deleteMessage } from "@/lib/api.ts";
import type { ContactMessage } from "@/lib/types.ts";

export default function AdminMessages() {
  const { lang } = useLang();
  const [messages, setMessages] = useState<ContactMessage[] | undefined>(undefined);
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    fetchMessages().then(setMessages).catch(() => setMessages([]));
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm(lang === "ar" ? "هل أنت متأكد من الحذف؟" : "Are you sure?")) return;
    try {
      await deleteMessage(id);
      toast.success(lang === "ar" ? "تم الحذف" : "Deleted");
      setMessages((current) => current?.filter((msg) => msg.id !== id));
    } catch {
      toast.error("Error");
    }
  };

  const handleExpand = async (id: number, isRead: boolean) => {
    setExpanded(expanded === id ? null : id);
    if (!isRead) {
      await markMessageRead(id).then((updated) => {
        setMessages((current) => current?.map((msg) => (msg.id === updated.id ? updated : msg)));
      }).catch(() => {});
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">{lang === "ar" ? "رسائل التواصل" : "Contact Messages"}</h1>
        <p className="text-muted-foreground text-sm mt-1">
          {messages !== undefined ? `${messages.length} ${lang === "ar" ? "رسالة" : "messages"} • ${messages.filter((m) => !m.read).length} ${lang === "ar" ? "غير مقروءة" : "unread"}` : "..."}
        </p>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {messages === undefined ? (
          <div className="p-8 text-center text-muted-foreground">...</div>
        ) : messages.length === 0 ? (
          <div className="p-12 text-center">
            <Mail className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">{lang === "ar" ? "لا توجد رسائل" : "No messages yet"}</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {messages.map((msg) => (
              <div key={msg.id} className={`transition-colors ${!msg.read ? "bg-amber-50/50 dark:bg-amber-900/10" : ""}`}>
                <div className="flex items-start gap-3 px-4 py-4">
                  <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${!msg.read ? "bg-gold" : "bg-transparent"}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-semibold text-sm">{msg.name}</span>
                      <span className="text-muted-foreground text-xs">{msg.email}</span>
                      {msg.phone && <span className="text-muted-foreground text-xs">{msg.phone}</span>}
                    </div>
                    <p className="text-sm font-medium mt-0.5">{msg.subject}</p>
                    {expanded === msg.id && (
                      <p className="text-sm text-muted-foreground mt-2 leading-relaxed bg-muted/30 rounded-lg p-3">
                        {msg.message}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleExpand(msg.id, msg.read)}
                      className="p-1.5 hover:bg-muted rounded cursor-pointer text-muted-foreground hover:text-foreground"
                      title={lang === "ar" ? "عرض" : "View"}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(msg._id)}
                      className="p-1.5 hover:bg-red-50 rounded cursor-pointer text-muted-foreground hover:text-destructive"
                      title={lang === "ar" ? "حذف" : "Delete"}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
