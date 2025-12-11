import toast, { Toaster } from "react-hot-toast";
import { sendOtp } from "../../services/auth";
import styles from "./SendOtpForm.module.css";

function SendOtpForm({ mobile, setMobile, setStep }) {
  const submitHandler = async (e) => {
    e.preventDefault();
    const { res, error } = await sendOtp(mobile);

    if (mobile.length !== 11) {
      return toast.error("لطفاشماره موبایل خودراواردنمایید.");
    } else if (res) {
      setStep(2);
    } else if (error) {
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={submitHandler} className={styles.form}>
      <p>ورودبه حساب کاربری</p>
      <span>
        برای استفاده از امکانات دیوار, لطفا شماره موبایل خودراواردکنید. کدتایید
        بهاین شماره موبایل ارسال میشود
      </span>
      <label htmlFor="input">شماره موبایل خودراواردکنید</label>
      <input
        id="input"
        type="text"
        placeholder="شماره موبایل"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
      />
      <button type="submit">ارسال کد تایید</button>
      <Toaster />
    </form>
  );
}

export default SendOtpForm;
