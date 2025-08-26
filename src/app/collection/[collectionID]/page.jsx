const API_URL = process.env.NEXT_PUBLIC_API_URL;
import SingleCollection from '@/components/SingleCollection/SingleCollection';
const getSingleCollection=async(id)=>{
  try{
    let response =await fetch(`${API_URL}/collection/${id}`)
    if(response.ok){
      let data=await response.json()
      return data
    }else{
      throw new Error("حدث خطأ ما")
    }
  }catch(e){
    console.log(e);
  }
}
const page = async({params}) => {
  let singleCollectionData=await getSingleCollection(params.collectionID)
  return (
    <SingleCollection singleCollectionData={singleCollectionData}/>
  )
}
export default page