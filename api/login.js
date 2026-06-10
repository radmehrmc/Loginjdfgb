export default async function handler(req, res) {

    if(req.method !== "POST"){
        return res.status(405).json({
            success:false
        });
    }

    const { username, password } = req.body;

    if(
        username !== process.env.LOGIN_USER ||
        password !== process.env.LOGIN_PASS
    ){
        return res.status(401).json({
            success:false
        });
    }

    const ip =
        req.headers["x-forwarded-for"] ||
        req.socket?.remoteAddress ||
        "Unknown";

    try {

        await fetch(process.env.DISCORD_WEBHOOK, {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                content:`${ip} has logged in to your account!`
            })
        });

    } catch {}

    return res.status(200).json({
        success:true
    });
}
