export function buildWhatsAppUrl(
  rawPhone: string,
  context?: { service?: string; packageName?: string }
): string | null {
  const digits = rawPhone.replace(/[^0-9]/g, "");
  if (digits.length < 10 || digits.length > 15) return null;

  const normalized = digits.length === 10 ? `91${digits}` : digits;
  const parts = ["Hi Mayank, I visited your website and want to discuss a music project."];
  if (context?.service) parts.push(`Service: ${context.service}`);
  if (context?.packageName) parts.push(`Package: ${context.packageName}`);

  return `https://wa.me/${normalized}?text=${encodeURIComponent(parts.join(" "))}`;
}
