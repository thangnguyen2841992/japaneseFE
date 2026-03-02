export async function myRequest(url: string) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Không thể kết nối đến URL: " + url);
    }

    return response.json();
}