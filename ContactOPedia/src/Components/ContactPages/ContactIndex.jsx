import { useState } from "react";
import FavoriteContacts from "./FavoriteContacts";
import GeneralContacts from "./GeneralContacts";
import AddContact from "./AddContact";

function ContactIndex() {
  const [contactList, setContactList] = useState([
    {
      id: 1,
      name: "Amar Shahi",
      phone: "9891610235",
      email: "amarshahi@gmail.com",
      isFavorite: false,
    },
    {
      id: 2,
      name: "Neha Singh",
      phone: "9721228575",
      email: "nehamarshahi@gmail.com",
      isFavorite: true,
    },
    {
      id: 3,
      name: "Shivansh Shahi",
      phone: "9891610235",
      email: "shivanshshahi@gmail.com",
      isFavorite: true,
    },
  ]);

  const [selectedContact, SetSelectedContact] = useState(null);
  const [isUpdating, SetIsUpdating] = useState(false);

  function handleUpdateContact(contact) {
    console.log(contact);
    SetSelectedContact(contact);
    SetIsUpdating(true);
  }

  function handleCancelUpdateContact() {
    SetSelectedContact(null);
    SetIsUpdating(false);
  }

  function handleToggleFavorite(contact) {
    setContactList((prevState) => {
      return prevState.map((obj) => {
        if (obj.id == contact.id) {
          return { ...obj, isFavorite: !obj.isFavorite };
        }
        return obj;
      });
    });
  }

  function handleEditUpdateContact(contact) {
    setContactList((prevState) => {
      return prevState.map((obj) => {
        if (obj.id == contact.id) {
          return {
            ...obj,
            name: contact.name,
            email: contact.email,
            phone: contact.phone,
          };
        }
        return obj;
      });
    });

    SetSelectedContact(null);
    SetIsUpdating(false);
    return { status: "success", msg: "Contact has been updated successfully" };
  }

  function handleToAddContact(newcontact) {
    const duplicateCheck = contactList.filter((x) => {
      if (x.name == newcontact.name && x.phone == newcontact.phone) {
        return true;
      }
    });

    if (duplicateCheck.length > 0) {
      return { status: "error", msg: "Contact already inserted.." };
    }

    const newFinalContact = {
      ...newcontact,
      id: contactList[contactList.length - 1].id + 1,
      isFavorite: false,
    };
    setContactList((prevState) => {
      return prevState.concat(newFinalContact);
    });

    return { status: "success", msg: "Contact was added successfully" };
  }

  function handleDeleteContact(contactId) {
    setContactList((prevState) => {
      return prevState.filter((obj) => {
        if (obj.id != contactId) {
          return true;
        } else {
          return false;
        }
      });
    });
  }

  return (
    <div className="container" style={{ minHeight: "85vh" }}>
      <div className="py-3">
        <div className="row py-2">
          <div className="col-6">ADD CONTACT</div>
          <div className="col-6">REMOVE CONTACT</div>
        </div>
        <div className="py-2">
          <div className="col-12">
            <AddContact
              handleToAddContact={handleToAddContact}
              isUpdating={isUpdating}
              selectedContact={selectedContact}
              handleEditUpdateContact={handleEditUpdateContact}
              cancelUpdateContact={handleCancelUpdateContact}
            ></AddContact>
          </div>
        </div>
        <div className="py-2">
          <div className="col-12">
            <FavoriteContacts
              favoriteClick={handleToggleFavorite}
              deleteContact={handleDeleteContact}
              updateContact={handleUpdateContact}
              contacts={contactList.filter((u) => u.isFavorite == true)}
            />
          </div>
        </div>
        <div className="py-2">
          <div className="col-12">
            <GeneralContacts
              favoriteClick={handleToggleFavorite}
              deleteContact={handleDeleteContact}
              updateContact={handleUpdateContact}
              contacts={contactList.filter((u) => u.isFavorite == false)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactIndex;
