const messages = {
  miss: {
    title: "اشتقت لك 💌",
    body: "فيه أحد اختار يقول لك إنه مشتاق لك 🧡"
  },
  laugh: {
    title: "أبي أضحك ☁️",
    body: "تعالي خذي لك ضحكة صغيرة ويوم أخف 🤍"
  },
  comfort: {
    title: "طمنيني 🌙",
    body: "بس حبيت أقول لك إن فيه أحد يبي يطمن عليك"
  },
  talk: {
    title: "أبي أقول لك شيء 🪐",
    body: "أنا أسمعك، قولي اللي بخاطرك على راحتك"
  },
  love: {
    title: "أبي جرعة حب 🧡",
    body: "تذكير صغير إنك غالية وتستاهلين كل الحلو"
  },
  surprise: {
    title: "أبي مفاجأة ✨",
    body: "لك مفاجأة صغيرة تنتظرك في عالم سدوفي"
  },
  upset: {
    title: "زعلانة منك 🥺",
    body: "فيه زعل يحتاج كلمة واهتمام، تعالي لعالمك"
  },
  listen: {
    title: "أبيك تسمعيني 🎧",
    body: "خذي راحتك بالكلام، فيه أحد مستعد يسمعك"
  }
};

export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const apiKey = process.env.ONESIGNAL_REST_API_KEY;

  if (!apiKey) {
    return Response.json(
      { error: "Notification service is not configured." },
      { status: 503 }
    );
  }

  let payload;

  try {
    payload = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const message = messages[payload?.feeling];

  if (!message) {
    return Response.json({ error: "Unknown feeling." }, { status: 400 });
  }

  const response = await fetch(
    "https://api.onesignal.com/notifications",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Key ${apiKey}`
      },
      body: JSON.stringify({
        app_id: "b983c752-5ec1-454d-9715-03a16e4d0bcc",
        include_aliases: {
          external_id: ["sadofi_receiver"]
        },
        target_channel: "push",
        headings: { ar: message.title },
        contents: { ar: message.body },
        url: "https://sadofi-sun-loveyou.netlify.app/"
      })
    }
  );

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    return Response.json(
      { error: "OneSignal rejected the notification." },
      { status: 502 }
    );
  }

  return Response.json({ ok: true, id: result.id ?? null });
};
