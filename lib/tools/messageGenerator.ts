import { getOpenAIClient, getOpenAIModel } from "@/lib/openai";
import { MESSAGE_GENERATOR_SYSTEM_PROMPT } from "@/lib/agent/prompts";
import { fetchCustomerMemory } from "@/lib/tools/memoryTool";
import type { GeneratedMessage, SelectedCustomer } from "@/lib/agent/types";

export async function generateWhatsAppMessage(
  customer: SelectedCustomer
): Promise<GeneratedMessage> {
  const memory = await fetchCustomerMemory(customer.customer_id);

  if (memory.do_not_contact || customer.do_not_contact) {
    return {
      customerId: customer.customer_id,
      customerName: customer.name,
      message: "Do not contact this customer.",
      language: memory.preferred_language || "English",
    };
  }

  const openai = getOpenAIClient();

  const input = {
    customer: {
      name: customer.name,
      city: customer.city,
      occupation: customer.occupation,
      relationship_years: customer.relationship_years,
      scoreReasons: customer.scoreReasons,
      recommendedProduct: customer.recommendedProduct,
      preferred_language: memory.preferred_language || customer.preferred_language || "English",
      preferred_tone: memory.preferred_tone || customer.preferred_tone || "professional-friendly",
      last_interaction_notes: memory.last_interaction_notes || customer.last_interaction_notes,
      best_contact_time: memory.best_contact_time,
    },
  };

  const response = await openai.chat.completions.create({
    model: getOpenAIModel(),
    messages: [
      { role: "system", content: MESSAGE_GENERATOR_SYSTEM_PROMPT },
      { role: "user", content: JSON.stringify(input, null, 2) },
    ],
    response_format: { type: "json_object" },
    temperature: 0.7,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error(`Failed to generate message for ${customer.name}`);
  }

  const parsed = JSON.parse(content) as GeneratedMessage;

  return {
    customerId: customer.customer_id,
    customerName: customer.name,
    message: parsed.message,
    language: parsed.language || memory.preferred_language || "English",
  };
}

export async function generateMessagesForCustomers(
  customers: SelectedCustomer[]
): Promise<GeneratedMessage[]> {
  const messages: GeneratedMessage[] = [];

  for (const customer of customers) {
    const message = await generateWhatsAppMessage(customer);
    messages.push(message);
  }

  return messages;
}
