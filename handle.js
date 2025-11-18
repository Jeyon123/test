export default function handler(req, res) {
    const body = req.body || {};
    const buttonIndex = body?.untrustedData?.buttonIndex;
  
    let response = {
      frame: {
        version: "vNext",
        image: "https://your-app.vercel.app/preview.png",
        buttons: [
          { label: "⬅️ Back", action: "post" },
        ],
      },
    };
  
    if (buttonIndex === 1) {
      response.frame.image = "https://your-app.vercel.app/hi.png";
    }
  
    res.status(200).json(response);
  }