import { createServerClient } from "@/lib/supabase/server";
import type { CustomerMemory } from "@/lib/agent/types";

export async function fetchCustomerMemory(
  customerId: string
): Promise<CustomerMemory> {
  const supabase = createServerClient();

  const [prefsResult, interactionsResult] = await Promise.all([
    supabase
      .from("customer_preferences")
      .select("*")
      .eq("customer_id", customerId)
      .single(),
    supabase
      .from("interactions")
      .select("*")
      .eq("customer_id", customerId)
      .order("interaction_date", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  const prefs = prefsResult.data;
  const interaction = interactionsResult.data;

  return {
    preferred_channel: prefs?.preferred_channel ?? null,
    preferred_language: prefs?.preferred_language ?? null,
    preferred_tone: prefs?.preferred_tone ?? null,
    best_contact_time: prefs?.best_contact_time ?? null,
    do_not_contact: prefs?.do_not_contact ?? false,
    last_interaction_notes: interaction?.notes ?? null,
    last_product_discussed: interaction?.product_discussed ?? null,
    last_interaction_outcome: interaction?.outcome ?? null,
    last_interaction_date: interaction?.interaction_date ?? null,
  };
}

export async function fetchMemoriesForCustomers(
  customerIds: string[]
): Promise<Map<string, CustomerMemory>> {
  const memoryMap = new Map<string, CustomerMemory>();

  await Promise.all(
    customerIds.map(async (id) => {
      const memory = await fetchCustomerMemory(id);
      memoryMap.set(id, memory);
    })
  );

  return memoryMap;
}
