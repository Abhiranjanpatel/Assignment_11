// UserProfile.js
import React from 'react';

function UserProfile() {
  function getUserInfo(name, age) {
    return `User ${name} is ${age} years old.`;
  }

  return <p>{getUserInfo("Akash", 25)}</p>;
}

export default UserProfile;
