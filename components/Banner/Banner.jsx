import { IoIosCheckmarkCircle, IoMdInformationCircle } from "react-icons/io";
import { IoIosWarning } from "react-icons/io";
import { MdError } from "react-icons/md";
import { IoInformationCircle } from "react-icons/io5";

export default function Banner({ status, title, text }) {
  let icon = "";
  if (status === "success") {
    icon = <IoIosCheckmarkCircle />;
  }
  if (status === 'warning'){
    icon = <IoIosWarning/>
  }
  if (status === 'error'){
    icon = <MdError />
  }
  if (status==='neutral'){
    icon = <IoInformationCircle />
  }
  return (
    <div className={`banner-container ${status}`}>
      <div className="title-container">
        <div className={`icon ${status}-icon`}>{icon}</div>
        <div className="text-container">
          <h3>{title}</h3>
          {
            text ? 
          <p className="banner-text">{text}</p>:null
            }
        </div>
      </div>
    </div>
  );
}
