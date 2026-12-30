export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  specialty: string;
  message: string;
  source: string;
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<void> {
  const url = process.env.NEXT_PUBLIC_ENQUIRY_SHEET_URL;
  await Promise.allSettled([
    url
      ? fetch(url, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "text/plain;charset=utf-8",
          },
          body: JSON.stringify(payload),
        })
      : Promise.resolve(),
    fetch("/api/enquiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }),
  ]);
}
