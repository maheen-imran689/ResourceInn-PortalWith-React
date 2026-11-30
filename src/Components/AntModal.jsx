import {Modal,Button} from "antd";
import {useState} from "react";
import infoIcon from '../assets/Images/info_icon.svg'
function AntModel(props){
  const [confirmLoading, setConfirmLoading] = useState(false);
  const showModal = () => {
    props.setOpenModalForAllBtn(true);
  };
  const handleOk = () => {
    setConfirmLoading(true);
    setTimeout(() => {
      props.setOpenModalForAllBtn(false);
      setConfirmLoading(false);
    }, 2000);
  };
  const handleCancel = () => {
    console.log('Clicked cancel button');
    props.setOpenModalForAllBtn(false);
  };

    return(
        <>
    {props.info? <Modal
        open={props.openModalForAllBtn}
        onOk={handleOk}
        confirmLoading={confirmLoading}
        onCancel={handleCancel}
        footer={
    <div className="flex justify-end gap-[10px] bg-gray-100 -mx-5 -mb-6 px-6 py-4 rounded-b-lg">
      <Button onClick={handleOk} className="bg-[#7635DC]">
        Contact Us
      </Button>
      <Button className="border bg-gray-100 border-1 border-[#7635DC]" loading={confirmLoading} onClick={handleCancel}>
        Cancel
      </Button>
    </div>
  }
      >
     <div className="flex justify-center gap-[10px] flex-col items-center">
       <img src={infoIcon}  alt="#" />
       <p className="text-gray-500 text-center">The maximum number of 10 employee(s) has <br /> been reached for this SaaS.</p>
       </div>
       <div>

       </div>
      </Modal>: <></>
     
}
        </>
    )
}
export default AntModel;