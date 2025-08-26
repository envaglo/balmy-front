"use server"
const API_URL = process.env.NEXT_PUBLIC_API_URL;
export const getCategoriesData = async () => {
  try {
    let response = await fetch(`${API_URL}/categories`, {
      next: {
        revalidate: 3600,
      },
    });
    if (!response.ok) {
      throw new Error("تحقق من إتصالك بالإنترنت");
    }
    let { data: resData } = await response.json();
    return resData;
  } catch (e) {
    return e;
  }
};