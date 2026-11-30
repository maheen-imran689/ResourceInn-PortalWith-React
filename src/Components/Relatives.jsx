function Relatives() {
    return (
        <>
          <div className="h-[100vh]">
      <div className="flex justify-between mt-[20px] border-b border-b-1 pb-[10px]">
        <h6 className="font-bold">Relatives</h6>
        <div className="flex gap-[15px]">
          <button className="bg-[#16A085] text-[14px] w-[80px] text-white p-[3px] rounded-lg border border-1 border-[#16A085]">
            Refresh
          </button>
          <button className="bg-[#460BA5] text-[14px] w-[80px] text-white p-[3px] rounded-lg border border-1 border-[#460BA5]" onClick={() => setOpenModel(true)}>
            Create
          </button>
        </div>
      </div>
      <div>
        <div className="mt-[10px]">
          <div className="bg-[#EAF6EA] border-l border-l-2 border-[#73B85C] flex justify-center items-center p-[14px]">
            <p className="text-[#73B85C]">No Record Found !</p>
          </div>
        </div>
      </div>
      </div>
        </>
    )
}
export default Relatives;