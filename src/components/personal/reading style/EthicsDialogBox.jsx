"use client";
import * as Dialog from "@radix-ui/react-dialog";
import ScrollBar from "../../ScrollBar";
import Link from "next/link";

const EthicsDialogBox = () => {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="ethics-dialog-overlay" />
      <Dialog.Content className="ethics-dialog-box">
        <div className="ethics-dialog-headline-and-close-btn">
          <Dialog.Close asChild>
            <button
              className="ethics-close-dialog-btn yellow-btn"
              aria-label="Close dialog"
            >
              Close
            </button>
          </Dialog.Close>
        </div>
        <ScrollBar color="yellow">
          <div className="ethics-dialog-text-area">
            <h3 className="ethics-dialog-headline">
              Code of Ethics
            </h3>
            <h4 className="ethics-dialog-sub-subhead">
              Terms of use / The process:
            </h4>
            <p>
              I believe that Tarot can help you
              see opportunities that you were not
              aware of or help you shift
              perspective on a situation or an
              issue. It can provide you with some
              freedom from overthinking or help
              you accept things.
            </p>
            <p>
              A tarot reading can inspire you
              moving forward and to find solutions
              to problems or issues in your life.
              A tarot reading can provide clarity,
              insights and guidance. It can help
              you make decisions.
            </p>
            <p>
              It can identify negative thought
              patterns and help you to break free
              from them. It can show you a way
              forward and inspire you on your
              path.
            </p>
            <p>
              I always aim to empower my clients,
              give them inspiration, insights,
              hope, support and when appropriate,
              advice. I am truthful and loyal to
              the meaning and messages from the
              cards as well as my intuition. I am
              honest and non-judgemental. I will
              always do my best to communicate
              with the client if I have any
              doubts. I will deliver the reading
              within the agreed timeframe. I will
              not give you false hope or advice on
              subjects I know nothing about. I
              will provide you with a professional
              reading that I am proud of, every
              time.
            </p>
            <p>
              Always keep in mind that our own
              personal Free Will is the most
              supreme law of the Universe. A tarot
              reading is never set in stone and
              your destiny will always depend on
              your actions and decisions. Tarot
              can give you guidance, but it can
              never dictate your life or predict
              your future. It's a snapshot of a
              moment in time, a situation or an
              issue, not the ultimative truth.
            </p>
            <p>
              You should only purchase a tarot
              reading from me if you trust the
              process and principle of a tarot
              reading. Purchase the reading with
              faith and openness in your heart and
              trust the process! If you are unsure
              of what a tarot reading is, please
              read this{" "}
              <Link
                className="ethics-dialog-link"
                href={
                  "https://www.strangecreativespacecrafts.com/blog/the-tarot-basics"
                }
                target="_blank"
              >
                blog post
              </Link>{" "}
              or do your own research before
              purchasing a reading from me. Thank
              you!
            </p>
            <h4>Experience:</h4>
            <p>
              I am a Biddy Tarot certified Tarot
              Advisor on a lifetime journey with
              the cards, always trying to improve
              my skills with courses, books and
              podcasts etc. I have hundreds of
              readings and many hours of studying
              and practicing behind me. Also I
              have a razor sharp intuition and 40+
              years of life experience for better
              or worse to draw from. Read more
              about me on the Work With Me page.
            </p>
            <Link
              href={"/work"}
              className="yellow-btn ethics-btn"
              target="_blank"
              aria-label="Link to Work With Me page"
            >
              Work with me
            </Link>
            <h4>Confidentiality:</h4>
            <p>
              I will promise your 100%
              confidentiality, your secrets and
              other information are completely
              safe with me.
            </p>
            <p className="ethics-focus-text">
              I do not read about:
            </p>
            <ul className="ethics-list">
              <li>“Yes/No” questions.</li>
              <li>
                Timeline questions (When? Will I
                ever..?)
              </li>
              <li>
                Questions relating to medical
                issues, pregnancy and legal
                matters.
              </li>
              <li>
                I do not do third party readings
                (what is going on with X and Y?)
                But in case of eg. relationship
                readings I might include questions
                that involve both you and your
                partner.
              </li>
              <li>
                I do not do readings for children.
                Tarot cards can hold some strong
                messages and not all children will
                be able to understand the concept
                or message of eg. the Death card.
                Working with or being read tarot
                to requires some life experience.
                It is not (just) a funny card
                game.
              </li>
            </ul>
            <p>
              I reserve the right to reject any
              customer or question without
              explanation.
            </p>
            <h4>Disclaimers:</h4>
            <ul className="ethics-list">
              <li>
                Tarot cannot determine your
                destiny or fate. It cannot predict
                the future. It cannot give you
                dates, names or places. It cannot
                help you find lost items or make
                someone fall in love with you.
              </li>
              <li>
                I am not a fortune-teller or a
                psychic. I am just a person with a
                sharp intuition who studied tarot.
                By buying a reading with me you
                accept that the message you
                receive might not resonate with
                you or give the answers you were
                hoping for or wanted. You accept
                that the reading might evoke
                unexpected feelings or trauma
                within you.
              </li>
            </ul>
            <h4>Attention:</h4>
            <p>
              I don’t see tarot reading as a party
              trick. Any enquires for events or
              parties will be considered on an
              individual basis and I reserve the
              right to decline any offers that are
              not in line with my principles or
              ethics.
            </p>
            <p>
              If a reading does not make sense
              right away, give it some time to
              settle. Save the PDF and go back
              later and read it again.
            </p>
            <h4>Availability:</h4>
            <p>
              Please note that this is a one-woman
              operated business so allow some time
              for me to reply. Also I am located
              in Denmark (GMT+2) so please take
              different time-zones and local
              holidays into consideration when
              waiting for a reply. I strive to
              reply to emails within 24-72 hours
              during weekdays, but sometimes life
              happens and it can take a bit
              longer.
            </p>
            <h4>Free Readings:</h4>
            <p>
              Please do not ask for a discount or
              a free reading, requests for this
              will be ignored. Sometimes I give
              away free readings or discount
              coupons on my Instagram account. So
              please stay in touch via
              @youluckydevil_tarot to be updated
              on those kinds of offerings.  For
              free reading requests in general,
              you can visit eg.{" "}
              <Link
                href={"https://biddytarot.com"}
                className="ethics-dialog-link"
                target="_blank"
                aria-label="link to Biddy Tarot website"
              >
                {" "}
                www.biddytarot.com{" "}
              </Link>
              who has a free reading program for
              their tarot students. 
            </p>
            <h4>Testimonials:</h4>
            <p>
              If I wish to share your feedback or
              testimonial (or parts of it) on
              Social Media or here on the website
              it will always be in an 100%
              anonymized version.
            </p>
            <h4>Refunds / Cancellations:</h4>
            <p className="ethics-focus-text">
              Readings:
            </p>
            <p>
              Once the order for a reading is
              placed and paid for it is
              non-refundable and cannot be
              canceled. A PDF tarot reading is a
              customized and personal reading made
              just for you, I spend a lot of time,
              effort and energy on it and
              therefore I have a strict no-refund
              policy.
            </p>
            <p className="ethics-focus-text">
              Physical product:
            </p>
            <p>
              Please read Terms & Conditions{" "}
              <Link
                className="ethics-dialog-link"
                href={
                  "https://www.strangecreativespacecrafts.com/terms-conditions"
                }
                target="_blank"
              >
                {" "}
                here.
              </Link>
            </p>
            <p className="ethics-finishing-text">
              Thank you for your understanding!
            </p>
          </div>
        </ScrollBar>
      </Dialog.Content>
    </Dialog.Portal>
  );
};

export default EthicsDialogBox;
