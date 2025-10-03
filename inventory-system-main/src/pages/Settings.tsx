import React, { useEffect, useState } from "react";
import Heading from "../components/Heading";
import InputField from "../components/Inputs/InputField";
import Button from "../components/Buttons/Button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { addUserSetting, getProducts, updataUser } from "../firebase/db";
import { useApp } from "../context/AppContext";
import { toast } from "react-toastify";

// 1) Accept raw FileList (so RHF can hand you the file input)
// 2) Validate size inside submit
const FormSchema = z.object({
  businessName: z.string(),
  contactInfo: z.string(),
  name: z.string(),
  location: z.string(),
  email: z.string().email(),
  id: z.string().optional(),
  image: z.any().optional(),
});

type FormType = z.infer<typeof FormSchema>;

const Settings: React.FC = () => {
  const { register, handleSubmit, reset } = useForm<FormType>({
    resolver: zodResolver(FormSchema),
  });
  const [userSetting, setUserSetting] = useState<any>();
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useApp();

  const handleFormSubmission = async (data: FormType) => {
    try {
      let imageUrl = userSetting?.image || "";

      const fileList = data.image as FileList | undefined;
      const file = fileList?.[0];
      if (file) {
        if (file.size > 2 * 1024 * 1024) {
          toast.error("File size must be less than 2MB");
          return;
        }

        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", "ml_default");
        formData.append("cloud_name", "ddhogdctu");

        const res = await fetch(
          "https://api.cloudinary.com/v1_1/ddhogdctu/image/upload",
          { method: "POST", body: formData }
        );
        const json = await res.json();

        if (!json.secure_url) {
          toast.error("Image upload failed. Please check your preset.");
          return;
        }
        imageUrl = json.secure_url;
      }

      const payload = {
        businessName: data.businessName,
        contactInfo: data.contactInfo,
        name: data.name,
        location: data.location,
        email: data.email,
        image: imageUrl,
      };

      if (userSetting) {
        await updataUser(userSetting.id, payload);
        toast.success("Settings updated successfully");
      } else {
        await addUserSetting({ ...payload, userId: user.uid });
        toast.success("Settings saved successfully");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while saving settings");
    }
  };

  // Load existing settings
  useEffect(() => {
    setIsLoading(true);
    getProducts("users", user.uid)
      .then((items: any) => {
        if (items.length) {
          setUserSetting(items[0]);
          // preload form values
          reset({
            businessName: items[0].businessName,
            contactInfo: items[0].contactInfo,
            name: items[0].name,
            location: items[0].location,
            email: items[0].email,
            // file input stays blank
          });
        }
      })
      .finally(() => setIsLoading(false));
  }, [user.uid, reset]);

  if (isLoading) return <h1>Loading...</h1>;

  return (
    <section className="py-5 px-3">
      <form onSubmit={handleSubmit(handleFormSubmission)}>
        <div className="flex gap-5 items-center">
          <Heading text="Settings" />
          <Button text="Save Changes" type="submit" />
        </div>

        <div className="grid md:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-3 mt-5">
          <InputField
            type="text"
            label="Business Name"
            disabled={isLoading}
            {...register("businessName")}
          />
          <InputField
            type="text"
            label="Contact Information"
            disabled={isLoading}
            {...register("contactInfo")}
          />
          <InputField
            type="text"
            label="Name"
            disabled={isLoading}
            {...register("name")}
          />
          <InputField
            type="text"
            label="Location"
            disabled={isLoading}
            {...register("location")}
          />
          <InputField
            type="email"
            label="Email"
            disabled={isLoading}
            {...register("email")}
          />
          <InputField
            type="file"
            label="Image"
            disabled={isLoading}
            {...register("image")}
          />
        </div>
      </form>

      {/* <Heading text="Sales Preferences" className="!text-xl mt-5" /> */}
      {/* <div>
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Default Payment Method
        </label>
        <input
          type="text"
          className="w-full p-2 border border-gray-300 rounded bg-gray-100 text-gray-500 cursor-not-allowed"
          value="Cash"
          disabled
        />
      </div> */}
    </section>
  );
};

export default Settings;
