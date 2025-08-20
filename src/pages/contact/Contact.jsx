import "./contact.css";
import TitleHeader from "../../components/title-header";
import ButtonCustom from "../../components/button/ButtonCustom";
import PlaceIcon from "@mui/icons-material/Place";
import EmailIcon from "@mui/icons-material/Email";
import CallIcon from "@mui/icons-material/Call";
import SendIcon from "@mui/icons-material/Send";
import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from "@mui/icons-material/GitHub";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    const serviceID = "service_odo7xzm";
    const templateID = "template_iy35o7f";
    const publicKey = "BM-yrfjfz0EoLCCPV";

    const templateParams = {
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      time: new Date().toLocaleString(),
    };

    emailjs
      .send(serviceID, templateID, templateParams, publicKey)
      .then((response) => {
        console.log("SUCCESS!", response.status, response.text);
        alert("Your message has been sent!");
        reset(); // clear form
      })
      .catch((err) => {
        console.error("FAILED...", err);
        alert("Failed to send. Please try again.");
      });
  };

  return (
    <>
      <div className="slide"></div>
      <div className="section contact">
        <TitleHeader first={"get in"} second={"touch"} third={"contact"} />
        <div className="container">
          <div className="contact-wrapper">
            <div className="contact-info">
              <h3>Don&apos;t be shy</h3>
              <p>
                Thank you for reading to the end. I hope that you have learned a
                little about me through this site. If you have any comments
                about this site or me, please use the form.
              </p>
              <ul className="contact-info__list">
                <li>
                  <div className="icon">
                    <PlaceIcon />
                  </div>
                  <span>Address</span>
                  Ho Chi Minh City, Vietnam
                </li>
                <li>
                  <div className="icon">
                    <EmailIcon />
                  </div>
                  <span>Email</span>
                  baophucpham2k4@gmail.com
                </li>
                <li>
                  <div className="icon">
                    <CallIcon />
                  </div>
                  <span>Phone</span>
                  <a href="tel:0399246128">0399246128</a>
                </li>
              </ul>

              <ul className="social-list">
                <li>
                  <a
                    href="https://www.facebook.com/baorphucs.pn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FacebookIcon />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/baorphucs"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GitHubIcon />
                  </a>
                </li>
              </ul>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="contact-form"
              id="contact-form"
            >
              <div className="field contact-form__info">
                <div className="contact-form__info-name">
                  <input
                    {...register("name", {
                      required: "Must not be blank",
                      validate: (value) =>
                        value.trim() !== "" ? true : "Must not be blank",
                    })}
                    type="text"
                    placeholder="NAME"
                  />
                  {errors.name && (
                    <span className="text-red-500 text-[12px] pl-4">
                      {errors.name?.message}
                    </span>
                  )}
                </div>
                <div className="contact-form__info-email">
                  <input
                    {...register("email", {
                      required: "Must not be blank",
                      validate: (value) =>
                        value.trim() !== "" ? true : "Must not be blank",
                    })}
                    type="email"
                    placeholder="EMAIL"
                  />
                  {errors.email && (
                    <span className="text-red-500 text-[12px] pl-4">
                      {errors.email?.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="field contact-form__subject">
                <input
                  {...register("subject", {
                    required: "Must not be blank",
                    validate: (value) =>
                      value.trim() !== "" ? true : "Must not be blank",
                  })}
                  type="text"
                  placeholder="SUBJECT"
                />
                {errors.subject && (
                  <span className="text-red-500 text-[12px] pl-4">
                    {errors.subject?.message}
                  </span>
                )}
              </div>
              <div className="field contact-form__message">
                <textarea
                  {...register("message", {
                    required: "Must not be blank",
                    validate: (value) =>
                      value.trim() !== "" ? true : "Must not be blank",
                  })}
                  placeholder="YOUR MESSAGE"
                ></textarea>
                {errors.message && (
                  <span className="text-red-500 text-[12px] pl-4">
                    {errors.message?.message}
                  </span>
                )}
              </div>

              <div className="field">
                <ButtonCustom type="submit">
                  <span className="btn-text">send message</span>
                  <span className="btn-icon">
                    <SendIcon />
                  </span>
                </ButtonCustom>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
