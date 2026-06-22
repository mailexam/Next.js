import { sendTest } from '../../../../mail.js';

export async function POST(request) {
  try {
    const body = await request.json();
    const { to, subject, text, body: messageBody } = body ?? {};

    await sendTest({
      to,
      subject,
      text: text ?? messageBody,
    });

    return Response.json({ status: 'ok' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
