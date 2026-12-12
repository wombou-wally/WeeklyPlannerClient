export interface ProblemDetails
{
    title?:string;
    status?: number
}
export interface user
{
    id : string
    firstName : string
    lastName : string
}


export async function Login(email:string, password:string)
{
    const response = await fetch("https://localhost:7108/api/auth/login",{method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({email,password}),credentials:"include"},);
    if(!response.ok)
    {
        const problem : ProblemDetails = await response.json();
        throw new Error(problem.title ?? "Invalide Email or Password");
    }
    return await response.json();
}
export async function Me()
{
    const response = await fetch("https://localhost:7108/api/auth/me",{method:"GET",credentials:"include"},);
    if(!response.ok)
    {
        return null;
    }
    return await response.json();
}

export interface RegisterInput
{
    firstName : string
    lastName : string
    email : string
    password : string
}

async function readError(response: Response): Promise<string>
{
    try
    {
        const body = await response.json();
        if (Array.isArray(body))
        {
            return body.map((e) => e.description).join(" ");
        }
        if (body.errors)
        {
            return Object.values(body.errors).flat().join(" ");
        }
        if (body.title)
        {
            return body.title;
        }
    }
    catch
    {
        return "Registration failed";
    }
    return "Registration failed";
}

export async function Register(input: RegisterInput)
{
    const response = await fetch("https://localhost:7108/api/auth/register",{method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(input), credentials:"include"},);
    if(!response.ok)
    {
        throw new Error(await readError(response));
    }
    return await response.json();
}

export async function Logout()
{
    await fetch("https://localhost:7108/api/auth/logout",{method:"POST",credentials:"include"},);
}
