export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).send("Method Not Allowed");
    }

    const webhookUrl = "https://discord.com/api/webhooks/1487483978402369618/DnS3_sWmfGr1PXEeyYBRrnJfPw0xccd6a9-5pc0dYBLAqdR6oTZFGvqA-8YILYPcky3V";

    try {
        const response = await fetch(webhookUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(req.body)
        });

        if (!response.ok) {
            return res.status(500).send("Discord 전송 실패");
        }

        return res.status(200).send("성공");
    } catch (err) {
        return res.status(500).send(err.toString());
    }
}
