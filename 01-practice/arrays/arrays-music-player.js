/*

You're building a Music Player.

let playlist = [
    "Believer",
    "Faded",
    "Alone",
    "Shape of You"
];

The user clicks "Play Next" on "Perfect".

Requirements
Insert "Perfect" after "Faded".
Do not remove any existing song.
Print the updated playlist.
Bonus: Explain why you chose that method over push().

*/

let playlist = [
    "Believer",
    "Faded",
    "Alone",
    "Shape of You"
];

// choose over push(), because we can't insert the element in-between items in array using push() method
let songAdded = playlist.splice(2,0,"Perfect");
console.log("Updated Playlist:", playlist);
console.log(songAdded);