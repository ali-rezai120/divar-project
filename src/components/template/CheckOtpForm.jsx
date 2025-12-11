import toast from "react-hot-toast";
import { checkOtp } from "../../services/auth";
import { setCookie } from "../../utils/cookie";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../../services/user";
import styles from "./CheckOtpForm.module.css";

function CheckOtpForm({ mobile, code, setCode, setStep }) {
  const navigate = useNavigate();
  const { refetch } = useQuery(["profile"], getProfile);

  const submitHandler = async (e) => {
    e.preventDefault();
    const { res, error } = await checkOtp(code, mobile);
    if (code.length !== 5) return toast.error("لطفاکدراواردکنید");

    if (res) {
      setCookie(res.data);
      navigate("/");
      refetch();
    }

    if (error) return toast.error(error.message);
  };

  return (
    <form onSubmit={submitHandler} className={styles.form}>
      <p>تاییدکداس ام اس شده</p>
      <span> کدپیامک شده به شماره{mobile} راواردکنید</span>
      <label htmlFor="input">کدتایید خودراواردکنید</label>
      <input
        id="input"
        type="text"
        placeholder="شماره موبایل"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <button type="submit">ورود</button>
      <button onClick={() => setStep(1)} className={styles.backButton}>
        تغییرشماره موبایل
      </button>
    </form>
  );
}

export default CheckOtpForm;
