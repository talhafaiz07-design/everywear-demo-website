import { createClient } from "@/lib/supabase/server";
import ContentEditorClient from "@/components/admin/ContentEditorClient";

export const metadata = {
  title: "Storefront Content | Everywear Bangladesh",
};

export default async function AdminContentPage() {
  const supabase = createClient();

  // Fetch all site content keys
  const { data, error } = await supabase
    .from("site_content")
    .select("key, value");

  if (error) {
    console.error("Error fetching site content:", error);
  }

  // Convert array to a key-value dictionary
  const initialData = ((data as unknown as Array<{key: string; value: unknown}>) || []).reduce((acc: Record<string, unknown>, item) => {
    acc[item.key] = item.value;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-semibold text-foreground">Storefront Content</h1>
        <p className="text-muted-foreground mt-1">Update the text and images on your public homepage directly without coding.</p>
      </div>
      
      <div className="bg-background border border-border p-6 rounded-md">
        <ContentEditorClient initialData={initialData} />
      </div>
    </div>
  );
}
