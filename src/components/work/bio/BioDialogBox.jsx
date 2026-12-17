"use client";
import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import ScrollBar from "@/components/ScrollBar";

const BioDialogBox = () => {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="bio-dialog-overlay" />
      <Dialog.Content className="bio-dialog-box">
        <div className="bio-dialog-headline-and-close-btn">
          <Dialog.Close asChild>
            <button
              className="bio-close-dialog-btn purple-btn"
              aria-label="Close dialog"
            >
              Close
            </button>
          </Dialog.Close>
        </div>
        <ScrollBar>
          <div className="bio-dialog-img-and-title-text-div">
            <Image
              src={
                "/assets/mariia_red_portrait.webp"
              }
              width={500}
              height={500}
              alt={
                "distorted red an blue portrait image of Mariia"
              }
              className="bio-img"
            ></Image>
            <div className="bio-dialog-text-area">
              <h3 className="bio-dialog-headline">
                Bio
              </h3>
              <h4 className="bio-dialog-sub-subhead">
                Mariia Snebjørk Damkjær.
                Copenhagen, Denmark.
              </h4>
              <Dialog.Description>
                Clairgnostic tarot reader,
                published author, modern witch,
                online mystic, and designer of
                occult-inspired creations. I
                curate witchy gatherings and
                create spaces—virtual and
                real—where intuition, magick, and
                community can meet.
              </Dialog.Description>
              <Dialog.Description>
                My practice blends divination,
                contemporary witchcraft,
                spellwork, storytelling, and the
                playful, insightful energy of
                modern meme magic(k).
              </Dialog.Description>
              <Dialog.Description>
                I work at the threshold between
                light and shadow, helping others
                find clarity, connection, and a
                spark of illumination in the
                darker places. My work is an open
                path into the living, breathing
                world of modern occult practice.
              </Dialog.Description>
            </div>
          </div>
          <div className="bio-dialog-occult-vitae-div">
            <h3 className="bio-dialog-headline">
              OccultVitae
            </h3>
            <div className="bio-dialog-occult-vitae-text-div">
              <h4 className="bio-dialog-sub-subhead">
                Esoteric Training & Courses
              </h4>

              <ul>
                <li>
                  Day of the Dead / All Souls Day
                  - Ritual workshops by Ida Van
                  Der Lee (Københavns Kommune -
                  Vester Kirkegård)
                </li>
                <li>
                  Esoteric astrology at
                  Astrologiskolen with Jona
                  Olavsdottir in Copenhagen
                </li>
                <li>
                  Biddy Tarot Certified Tarot
                  Advisor. 
                </li>
                <li>
                  Plus various online courses from
                  esoteric teachers, modern
                  witches, magicians and tarot
                  readers: Marco Visconti, Linda
                  Rauch, Liz Worth, Sarah Faith
                  Gottesdiener, Mami Onami, Gina
                  Spriggs etc.
                </li>
                <li>
                  Clairvoyance school in
                  Copenhagen
                </li>
                <li>
                  Clairvoyance course in
                  Klampenborg
                </li>
              </ul>

              <h4 className="bio-dialog-sub-subhead">
                Passion projects
              </h4>

              <ul>
                <li>
                  Founder, facilitator and hostess
                  of the Copenhagen Occult Club
                </li>
                <li>
                  Lecture: Witchcraft as Inner
                  Activism: From Individual
                  Practice to the Magick of
                  Community at the seminar;
                  Witchcraft and Ecospirituality
                  at the University of Copenhagen
                </li>
                <li>
                  Lecture: “Tarot: Ancient Magick
                  For Today’s Binge-Watcher” and
                  co-facilitator of “Sacred
                  Ceremony of the Dark Feminine”
                  at Occulture Conference Berlin
                  2023.
                </li>
                <li>
                  Organizer of the Witch Markets
                  and Det Okkulte Marked (Køge
                  Museum)
                </li>
                <li>
                  Creator of the concept and
                  hostess at Det Okkulte Dilemma
                </li>
              </ul>

              <h4 className="bio-dialog-sub-subhead">
                Collaborations
              </h4>

              <ul>
                <li>
                  Author of the Earth Magick -
                  Hermetic Prophecies Tarot
                  guidebook. Collaboration with
                  Daniel Martin Diaz.
                </li>
                <li>
                  Co-creator of ENIGMA23 - Lucha
                  Libre Tarot. Collaboration with
                  Zven Balslev Cult Pump.
                </li>
                <li>
                  CPH:DOX Opening ritual + talk
                  for HEKS / WITCH by Emil
                  Nørgaard Munk.
                </li>
                <li>
                  CC X THE OCCULT. Collaboration
                  with Copenhagen Contemporary’s
                  Museum shop. Products on
                  display, exhibition & events +
                  taroscopes for their app.
                </li>
                <li>
                  “Love Magic” Valentine’s
                  Pop-Up-Shop (+ Tarot Readings)
                  at Hotel 25 Hours Copenhagen.
                </li>
                <li>
                  Guest blog post on Black Flowers
                  “The Making of a Modern
                  Magician: Embracing the Weirdo
                  Within”
                </li>
                <li>
                  Official Tarot Witch of
                  Copenhell (2024 + 2025)
                </li>
                <li>
                  Køge Museum X Copenhagen Occult
                  Club “Witch Tales Unveiled” +
                  Det Okkulte Marked
                </li>
                <li>
                  Tarot Readings at The Fool’s
                  Journey group exhibition curated
                  by Rose Eken at Gallery Eighteen
                  / Gallery V1 in Copenhagen.
                </li>
                <li>
                  Field Trip to HEX! Museum of
                  Witch Hunt in Ribe
                </li>
              </ul>

              <h4 className="bio-dialog-sub-subhead">
                Podcasts
              </h4>

              <ul>
                <li>
                  Fårking Uhyggeligt X Det Okkulte
                  Dilemma (in Danish): (Spotify)
                  To be found on all podcast
                  platforms.
                </li>
                <li>
                  Sjælehverv (in Danish) :
                  “Tarotheks Mariia Snebjørk”
                  (Spotify) To be found on all
                  podcast platforms.
                </li>
                <li>
                  Fårking Uhyggeligt (in Danish) :
                  “Tarot - En guide til de okkulte
                  kort med Mariia Snebjørk”
                  (Spotify) To be found on all
                  podcast platforms.
                </li>
                <li>
                  Biddy Tarot Podcast: “Modern
                  Magic with Mariia Snebjørk
                  Damkjær” (YouTube) Also to be
                  found on all podcast platforms.
                </li>
                <li>
                  Det Spirituelle Hjørne (in
                  Danish) : “Et okkult kortspil 
                  (tarot, mystik &
                  underbevidsthed)“  (Spotify) To
                  be found on all podcast
                  platforms.
                </li>
                <li>
                  Det Spirituelle Hjørne (in
                  Danish) : “Skabelse,
                  bogskrivning og mere om tarot”
                  (Spotify) To be found on all
                  podcast platforms.
                </li>
                <li>
                  Tarot er Hot (in Danish) :
                  “Mariia Snebjørk Damkjær er i
                  studiet” (Spotify) To be found
                  on all podcast platforms.
                </li>
              </ul>

              <h4 className="bio-dialog-sub-subhead">
                Various events
              </h4>
              <p className="bio-dialog-various-intro">
                Over the years, I’ve brought my
                tarot and witchy hosting to a wide
                range of events. Here are some of
                the collaborators I’ve had the
                pleasure of working with:
              </p>

              <div className="bio-dialog-various-events-div">
                <div className="bio-first-ul-div">
                  <ul>
                    <li>Køge Museum</li>
                    <li>Copenhell</li>
                    <li>CPH:DOX film festival</li>
                    <li>
                      Zadig & Voltaire -
                      Copenhague Flagship
                    </li>
                    <li>La Diosa Copenhagen</li>
                    <li>
                      AC Hotel Bella Sky
                      Copenhagen.
                    </li>
                    <li>
                      Hotel 25 Hours Copenhagen
                    </li>
                    <li>
                      Copenhagen Comtemporary.
                    </li>
                    <li>
                      Gallery Eighteen / Gallery
                      V1 in Copenhagen.
                    </li>
                  </ul>
                </div>
                <div className="bio-last-ul-div">
                  <ul>
                    <li>
                      Hotel 25 Hours Paper Island
                    </li>
                    <li>Netflix (Wednesday)</li>
                    <li>VILLA CPH</li>
                    <li>Mercedes</li>
                    <li>NIMB Tivoli</li>
                    <li>
                      Kulturhuset Islands Brygge
                    </li>
                    <li>Bryggekælderen</li>
                    <li>H15 Scene + Studio</li>
                  </ul>
                  <p>... and more</p>
                </div>
              </div>
              <p className="bio-dialog-end-text">
                If you want to work with me feel
                free to contact me:{" "}
                <a
                  className="bio-mail"
                  href="mailto:lobstermoontarot@gmail.com"
                >
                  lobstermoontarot@gmail.com
                </a>
              </p>
            </div>
          </div>
        </ScrollBar>
      </Dialog.Content>
    </Dialog.Portal>
  );
};

export default BioDialogBox;
