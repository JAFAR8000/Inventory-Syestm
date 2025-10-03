import React, { useEffect, useState } from "react";
import Heading from "../components/Heading";
import { FaPhoneAlt, FaUser } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoLocation } from "react-icons/io5";
import Button from "../components/Buttons/Button";
import { FaCircleUser } from "react-icons/fa6";
import { getProducts } from "../firebase/db";
import { useNavigate } from "react-router";
import { useApp } from "../context/AppContext";

const Profile: React.FC = () => {
  const navigate = useNavigate();
  // const { user } = useUser();
  const { user } = useApp();
  const [profile, setProfile] = useState<any>({});
  useEffect(() => {
    async function getUser() {
      const item = await getProducts("users", user.uid);
      setProfile(item[0]);
      console.log(item[0]);
    }
    getUser();
  }, [user.uid]);
  return (
    <section className="py-5 px-3">
      <Heading text="Profile" />
      <div className="relative mx-auto flex items-center justify-center">
        {profile.image ? (
          <img
            src={profile.image}
            alt=""
            className="w-1/5  mt-5 object-contain rounded-full"
          />
        ) : (
          <FaCircleUser className=" text-gray-500 mt-5 " size={200} />
        )}
      </div>
      <ul className="flex justify-between flex-wrap gap-4 text-base mt-6">
        <li className="flex items-center gap-2">
          <FaUser size={15} className="text-green-400" />{" "}
          {profile.name ? profile.name : "unKnown"}
        </li>
        <li className="flex items-center gap-2">
          <MdEmail size={15} className="text-green-400" /> {profile.email}
        </li>
        <li className="flex items-center gap-2">
          <FaPhoneAlt size={15} className="text-green-400" />
          {profile.contactInfo ? profile.contactInfo : "nun"}
        </li>
        <li className="flex items-center gap-2">
          <IoLocation size={15} className="text-green-400" />
          {profile.location ? profile.location : "nun"}
        </li>
      </ul>
      <div className="flex items-center justify-center mt-4">
        <Button
          text="Edit Profile"
          className="mx-auto"
          handleClick={() => navigate("/settings")}
        />
      </div>
    </section>
  );
};

export default Profile;
