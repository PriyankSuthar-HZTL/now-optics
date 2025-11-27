import React from "react";
import style from "../ChatBotMessageContainer/ChatBotMessageContainer.module.scss";
import Link from "next/link";
import { isEnableForTenant } from "@/utils/tenant.utils";
import { guidedSalesPilotOnlyCheck } from "@/utils/common.utils";
import CallIcon from "@mui/icons-material/Call";
import { ImageUrlConstants } from "@/constants/image.url.constants";
interface MessageRendererProps {
  content: any;
  handleSend: (message?: string | undefined) => void;
  handleGuidedSalesClick: () => void;
  env: {
    [key: string]: string | undefined;
  } | null;
}

const MessageRenderer = ({
  content,
  handleSend,
  handleGuidedSalesClick,
  env,
}: MessageRendererProps) => {
  if (!Array.isArray(content)) return null;

  const renderNode = (node: any, index: number) => {
    switch (node.type) {
      case "paragraph":
        return (
          <p key={index}>
            {node.value.map((v: any, i: number) => {
              if (v.type === "text")
                return (
                  <span
                    className={style.receiverMessageText}
                    key={i}
                    style={
                      i === node.value.length - 1 &&
                        Array.isArray(content) &&
                        content[index + 1]?.type &&
                        content[index + 1]?.type !== "paragraph" &&
                        content[index + 1]?.type !== "divider"
                        ? { marginBottom: "8px", display: "inline-block" }
                        : undefined
                    }
                  >
                    {v.value && i > 0 && <>&nbsp;</>}
                    {v.value}&nbsp;
                  </span>
                );
              if (v.type === "bold")
                return (
                  <span className={style.receiverBoldText} key={i}>
                    &nbsp;{v.value}&nbsp;
                  </span>
                );
              if (v.type === "link") {
                const nextIsLink = node.value[i + 1]?.type === "link";
                return (
                  <>
                    <Link
                      key={i}
                      href={v.href}
                      className={style.receiverLinkText}
                    >
                      {v.value}
                    </Link>
                    {nextIsLink && <>&nbsp;</>}
                  </>
                );
              }
              if (v.type === "image")
                return (
                  <img
                    key={i}
                    src={v.src}
                    alt={v.alt || "chatbot image"}
                    className={style.chatImage}
                  />
                );
              return null;
            })}
          </p>
        );
      case "heading":
        return (
          <span key={index} className={style.receiverBoldText}>
            {node.value}
          </span>
        );
      case "divider":
        return <hr key={index} className={style.divider} />;
      case "list":
        return (
          <ul key={index} className={style.receiverList}>
            {node.items.map((item: any, idx: number) => (
              <li key={idx}>
                {Array.isArray(item)
                  ? item.map((v: any, i: number) => {
                    if (v.type === "text")
                      return (
                        <span className={style.receiverMessageText} key={i}>
                          {v.value && i > 0 && <>&nbsp;</>}
                          {v.value}&nbsp;
                        </span>
                      );
                    if (v.type === "bold")
                      return (
                        <span className={style.receiverBoldText} key={i}>
                          {v.value}
                        </span>
                      );
                    if (v.type === "link")
                      return (
                        <Link
                          key={i}
                          href={v.href}
                          className={style.receiverLinkText}
                        >
                          {v.value}
                        </Link>
                      );
                    return null;
                  })
                  : null}
              </li>
            ))}
          </ul>
        );
      case "button":
        return (
          <button
            key={index}
            className={
              node.class === "large"
                ? style.chatLargeButton
                : style.chatSmallButton
            }
            onClick={() => handleSend(node.value)}
          >
            <span className={style.btnText}>{node.value}</span>
          </button>
        );
      case "image":
        return (
          <img
            key={index}
            src={node.src}
            alt={node.alt || "chatbot image"}
            className={style.chatImage}
          />
        );
      case "orderHistory":
        return (
          <div key={index} className={style.orderHistoryContainer}>
            {Array.isArray(node.value) &&
              node.value.length > 0 &&
              node.value.map((order: any, i: number) => (
                <>
                  <div key={i} className={style.orderHistoryCard}>
                    <div>
                      <img
                        src={order.image}
                        alt={`Order ${order["Order Id"]} image`}
                        className={style.orderHistoryImage}
                      />
                    </div>
                    <div className={style.orderHistoryDetails}>
                      <div className={style.orderData}>
                        Order # {order["Order Id"]}
                      </div>
                      <div className={style.orderData}>
                        Status: {order["Status"]}
                      </div>
                      <div className={style.orderData}>
                        Est. Ready: {order["Est. Ready"]}
                      </div>
                    </div>
                  </div>
                  {i < node.value.length - 1 && <hr className={style.divider} />}
                </>
              ))}
          </div>
        );
      case "examBookingSuccess":
        return (
          <div key={index} className={style.examBookingSuccessContainer}>
            <div className={style.examBookingMessage}>{node.value.message}</div>
            <div className={style.examBookingDetail}>
              <img
                src={ImageUrlConstants.AI_CHATBOT.LOCATION_ICON}
                alt="location"
                width={18}
                height={18}
              />
              <span
                className={style.examBookingText}
                style={{ textDecoration: "underline" }}
              >
                {node.value.location}
              </span>
            </div>
            <div className={style.examBookingDetail}>
              <img
                src={ImageUrlConstants.AI_CHATBOT.CALENDAR_ICON}
                alt="date"
                width={18}
                height={18}
              />
              <span className={style.examBookingText}>{node.value.date}</span>
            </div>
            <div className={style.examBookingDetail}>
              <img
                src={ImageUrlConstants.AI_CHATBOT.CLOCK_ICON}
                alt="time"
                width={18}
                height={18}
              />
              <span className={style.examBookingText}>{node.value.time}</span>
            </div>
            {/* {node.value.button && (
              <button
                className={
                  node.value.button.class === "large"
                    ? style.chatLargeButton
                    : style.chatSmallButton
                }
                onClick={() => handleSend(node.value.button.value)}
              >
                {node.value.button.value}
              </button>
            )} */}
          </div>
        );
      case "examType":
        return (
          <div key={index} className={style.examTypeContainer}>
            {Array.isArray(node.value) &&
              node.value.map((btn: any, i: number) => (
                <button
                  key={i}
                  className={
                    btn.class === "large"
                      ? style.chatLargeButton
                      : style.chatSmallButton
                  }
                  onClick={() => handleSend(btn.value.text)}
                >
                  <span className={style.btnText}>{btn.value.text}</span>
                  {btn.value.subText && (
                    <div className={style.examTypeSubText}>
                      {btn.value.subText}
                    </div>
                  )}
                </button>
              ))}
          </div>
        );
      case "requireSpecialAssistance":
        return (
          <div key={index} className={style.specialAssistanceContainer}>
            <span className={style.receiverMessageText}>
              {node.value.message}
            </span>
            {node.value.button && (
              <div>
                <Link
                  href={`tel:${node.value.button.value}`}
                  className={style.chatLargeButton}
                >
                  <div className={style.callIconConatiner}>
                    <CallIcon className={style.callIcon} fontSize="small" />
                    <span className={style.btnText}>
                      {node.value.button.value}
                    </span>
                  </div>
                </Link>
              </div>
            )}
          </div>
        );
      case "showGuidedSales":
        return (
          <>
            {isEnableForTenant() &&
              env?.NEXT_PUBLIC_GUIDED_SALE_ENABLE === "true" &&
              guidedSalesPilotOnlyCheck(
                env?.NEXT_PUBLIC_GUIDED_SALES_PILOT_ONLY_ENABLE
              ) ? (
              <button
                key={index}
                className={style.chatLargeButton}
                onClick={() => handleGuidedSalesClick()}
              >
                <span className={style.btnText}>Shop With Specialist</span>
              </button>
            ) : (
              <span className={style.receiverMessageText}>
                Shop with Specialist Unavailable
              </span>
            )}
          </>
        );
      case "appointmentTimeSelector":
        const [visibleCount, setVisibleCount] = React.useState(8);
        const chunkSize = 8;

        const buttons = Array.isArray(node.value.buttons)
          ? node.value.buttons
          : [];
        const visibleButtons = buttons.slice(0, visibleCount);
        const hasMore = visibleCount < buttons.length;

        const handleLoadMore = () => {
          setVisibleCount((prev) => Math.min(prev + chunkSize, buttons.length));
        };

        return (
          <div key={index} className={style.appointmentTimeSelectorContainer}>
            <span className={style.receiverMessageText}>
              {node.value.message}
            </span>

            <div className={style.appointmentTimeButtons}>
              {visibleButtons.map((btn: any, i: number) => (
                <button
                  key={i}
                  className={
                    btn.class === "large"
                      ? style.chatLargeButton
                      : style.chatSmallButton
                  }
                  onClick={() => handleSend(btn.value)}
                >
                  <span className={style.btnText}>{btn.value}</span>
                </button>
              ))}
            </div>
            {hasMore && (
              <button
                className={style.chatLargeButton}
                onClick={handleLoadMore}
              >
                <span className={style.btnText}>Show Me More</span>
              </button>
            )}
          </div>
        );
      case "sessionClosedResponse":
        return (
          <div className={style.sessionClosedContainer}>
            <span className={style.receiverMessageText}>
              It looks like you have been away for a while. You can message
              again anytime when you are ready.
            </span>
            <div className={style.sessionClosedActions}>
              <button
                className={style.chatLargeButton}
                onClick={() => handleSend("Book Eye Exam")}
              >
                <span className={style.btnText}>Book Eye Exam</span>
              </button>
              <button
                className={style.chatLargeButton}
                onClick={() => handleSend("Check Order Status")}
              >
                <span className={style.btnText}>Check Order Status</span>
              </button>
              {isEnableForTenant() &&
                env?.NEXT_PUBLIC_GUIDED_SALE_ENABLE === "true" &&
                guidedSalesPilotOnlyCheck(
                  env?.NEXT_PUBLIC_GUIDED_SALES_PILOT_ONLY_ENABLE
                ) && (
                  <button
                    key={index}
                    className={style.chatLargeButton}
                    onClick={() => handleGuidedSalesClick()}
                  >
                    <span className={style.btnText}>Shop With Specialist</span>
                  </button>
                )}
              <button
                className={style.chatLargeButton}
                onClick={() => handleSend("Frequently Asked Questions")}
              >
                <span className={style.btnText}>
                  Frequently Asked Questions
                </span>
              </button>
            </div>
          </div>
        );
      case "socketConnectionFailure":
        return (
          <div key={index} className={style.socketFailureContainer}>
            <span className={style.receiverMessageText}>
              Oops! Stan, our virtual assistant, is taking a quick break. He’ll
              be back soon to help you out. In the meantime, here are some
              helpful options:&nbsp;
            </span>
            <span className={style.socketFailureActions}>
              <Link href="/book-eye-exam" className={style.receiverLinkText}>
                Book Exam
              </Link>
              <span className={style.receiverMessageText}>,&nbsp;</span>
              <Link href="/order-status" className={style.receiverLinkText}>
                Order Status
              </Link>
              <span className={style.receiverMessageText}>
                ,&nbsp; or &nbsp;
              </span>
              <Link href="/faq" className={style.receiverLinkText}>
                FAQs
              </Link>
            </span>
          </div>
        );
      case "rescheduleAppointment":
        return (
          <div key={index} className={style.rescheduleAppointmentContainer}>
            <span className={style.receiverMessageText}>
              {node.value.message}
            </span>
            {node.value.myAccountButton && (
              <div>
                <Link
                  href={node.value.myAccountButton.href}
                  className={style.chatLargeButton}
                >
                  <div className={style.callIconConatiner}>
                    <span className={style.btnText}>
                      {node.value.myAccountButton.value}
                    </span>
                  </div>
                </Link>
              </div>
            )}
            {node.value.callButton && (
              <div>
                <Link
                  href={`tel:${node.value.callButton.value}`}
                  className={style.chatLargeButton}
                >
                  <div className={style.callIconConatiner}>
                    <span className={style.btnText}>
                      {node.value.callButton.value}
                    </span>
                  </div>
                </Link>
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return <div>{content.map(renderNode)}</div>;
};

export default MessageRenderer;
