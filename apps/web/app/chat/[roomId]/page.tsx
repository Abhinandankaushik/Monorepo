
const page = async  (props : any) => {

    const roomId = (await props.params)?.roomId
    
  return (
    <div>
        Welcome Room ID : {roomId}
    </div>
  )
}

export default page