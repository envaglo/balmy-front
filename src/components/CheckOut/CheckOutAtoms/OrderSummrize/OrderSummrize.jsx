export default function OrderSummrize({data}) { 

  let dataArray = [
    {
      label: "إجمالــي المنتجات",
      value: ["منتج",data?.data?.itemsNumber],
    },
    {
      label: "سعــر المنتجــات",
      value: [<i className="icon-rial text-sm"></i>, data?.data?.Subtotal],
    },

    {
      label: "مصاريــف الشحــن",
      value: [<i className="icon-rial text-sm"></i>, data?.data?.ShippingFees],
    },

    {
      label: "إجمالــي سعر المنتجــات",
      value: [<i className="icon-rial text-sm"></i>, data?.data?.TotalAmount],
    },

    {
      label: "عنوان الشحن",
      value: ["", data?.data?.ShippingAddress],
    },
    {
      label: "اسم العميل",
      value: ["", data?.data?.customerName],
    },
    {
      label: "رقم الهاتف",
      value: ["", data?.data?.phoneNumber],
    },
  ];
  
  return (
    <div className="flex flex-col gap-3 h-fit px-4 py-3 md:p-5 rounded-lg shadow-md w-[300px] xs:mt-5 md:mt-0">
      {dataArray.map((i, index) => 
        
          <div key={index} className="flex flex-row-reverse justify-between items-center">
            <h5 className="text-right text-nowrap text-sm md:text-base ">
              <span>:</span> <span>{i.label}</span>{" "}
            </h5>
            <p className="flex-1 flex gap-1 text-left text-xs md:text-sm">
              <span>{i.value[0]}</span>
              <span>{i.value[1]}</span>
            </p>
          </div>
        
      )}
    </div>
  );
}
