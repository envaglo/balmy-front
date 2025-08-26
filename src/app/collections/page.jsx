import Collections from "@/components/Collections/Collections";
const API_URL = process.env.NEXT_PUBLIC_API_URL;
const getAllCollections=async ()=>{
  try{
    const response=await fetch(`${API_URL}/collection`);
    if(response.ok){
      let data=await response.json()
      return data.Collections
    }else{
      throw new Error("حدث خطأ ما")
    }
  }catch(e){
    console.log(e);
  }
}
const page =async () => {
  const allCollectionData= await getAllCollections();
  return (
    <Collections allCollectionData={allCollectionData}/>
  )
}
export default page