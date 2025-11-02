import React, { useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import { CiMail } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";
import { useAuth } from "../../../context/AuthProvider";
import avatar from "../../../assets/images/avatar.png";
import InputElement from "../../../components/features/CustomForm/InputElement";
import { useForm } from "../../../context/FormContext";
import Loader from "../../../components/shared/Loader";

function MyProfile() {
  // State to manage the visibility of the update form
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const { user, updateUserProfile } = useAuth();
  const { formData, resetForm, validateAllFields, isValid } = useForm();
  const { displayName, email, photoURL } = user;

  const inputFieldsData = [
    {
      name: "name",
      label: "Name",
      type: "text",
      placeholder: "Enter Name",
    },
    {
      name: "photoUrl",
      label: "Photo URL",
      type: "text",
      placeholder: "Enter Photo URL",
    },
  ];

  const handleUpdateProfile = (e) => {
    e.preventDefault();

    if (validateAllFields()) {
      const { name, photoUrl } = formData;
      updateUserProfile(name, photoUrl)
        .then(() => {
          console.log("Updated user");
        })
        .catch((err) => {
          setError(err);
          console.log("error:", err);
        });
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setError(null);
    setSuccess(null);
    resetForm({ name: displayName, photoUrl: photoURL });
  };

  useEffect(() => {
    resetForm({ name: displayName, photoUrl: photoURL });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {loading ? (
        <Loader time={0.3} setLoading={setLoading} />
      ) : (
        <div className="common-container mt-15 lg:min-h-[calc(100vh-6rem)] py-12 md:py-20 flex justify-center items-start bg-base-200 text-base-content">
          <div className="card w-full max-w-2xl shadow bg-base-100 p-8 md:p-12">
            {/*Header & Avatar Section */}
            <div className="flex flex-col items-center mb-10">
              <div className="avatar ring ring-primary ring-offset-base-100 ring-offset-8 rounded-full mb-6">
                <div className="w-60 rounded-full">
                  <img
                    src={photoURL || avatar}
                    alt={`${displayName}'s Profile`}
                  />
                </div>
              </div>

              {/* Welcome Message */}
              <h1 className="text-[2.2rem] sm:text-[3.2rem] font-bold text-purple-500">
                Welcome, {displayName ? displayName.split(" ")[0] : "Boss"}!
              </h1>
              <p className="text-base-content text-opacity-70 mt-1">
                Your SnowyPaws Cozy Companion Hub.
              </p>
            </div>

            {/* User Information List */}
            {!isEditing ? (
              <div className="space-y-4 ">
                {/* Name Field */}
                <div className="flex items-center gap-4 p-4 bg-base-200 rounded-lg shadow-inner mb-8">
                  <CgProfile size={24} className="text-rose-200" />
                  <div>
                    <p className="text-xs font-semibold text-base-content text-opacity-50 uppercase tracking-wider">
                      Full Name
                    </p>
                    <p className="text-[1.6rem] font-medium text-base-content capitalize">
                      {displayName}
                    </p>
                  </div>
                </div>

                {/* Email Field */}
                <div className="flex items-center gap-4 p-4 bg-base-200 rounded-lg shadow-inner">
                  <CiMail size={24} className="text-rose-300" />
                  <div>
                    <p className="text-xs font-semibold text-base-content text-opacity-50 uppercase tracking-wider">
                      Email Address
                    </p>
                    <p className="text-[1.6rem] font-medium text-base-content">
                      {email}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              // Profile Update Form
              <form onSubmit={handleUpdateProfile} className="space-y-6">
                {inputFieldsData.map((inputField, indx) => (
                  <InputElement key={indx + 1} inputField={inputField} />
                ))}
                {error && (
                  <div className="text-error text-xl mt-4 text-center">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="text-success text-xl mt-4 text-center">
                    {success}
                  </div>
                )}

                <div className="flex justify-end gap-4 mt-8">
                  <button
                    type="button"
                    className="btn  text-[1.6rem] h-16"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={`btn btn-xl text-[1.6rem] h-16 ${
                      isValid
                        ? "btn-primary"
                        : "btn-disabled opacity-80  cursor-not-allowed bg-gray-300"
                    }`}
                    disabled={!isValid}
                  >
                    {loading ? "Updating..." : "Save Changes"}
                  </button>
                </div>
              </form>
            )}

            {/* Action Button */}
            <div className="mt-10">
              {!isEditing && (
                <button
                  className="btn btn-xl h-20 btn-primary w-full text-[1.8rem] font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => setIsEditing(true)}
                >
                  <FaEdit size={22} />
                  Update Profile
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MyProfile;
