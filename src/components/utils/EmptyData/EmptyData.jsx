import "./EmptyData.css"
const EmptyData = ({text,style}) => {
  return (
    <div className="empty text-xl" style={style}>{text}</div>
  )
}
export default EmptyData