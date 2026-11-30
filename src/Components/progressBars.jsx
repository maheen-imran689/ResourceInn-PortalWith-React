function ProgressBars(prop) {
    return(
        <>
        <div className="flex flex-col mt-[2px] px-[15px] py-[5px] pb-[9px]"> 
            <div className="flex justify-between">
            <p className="text-[14px]">{prop.progressLeftSideData}</p>
            <p className="text-[14px]">{prop.progressRightSideData}</p>
            </div>
        
        <div  style={{background:prop.progressWholeClr}}
         className={`h-[5px] w-full`}>
              <div style={{background:prop.valueClr}} className={`h-[5px] w-[50%]`}></div>
        </div>
        </div>
        </>
    )
}
export default ProgressBars;