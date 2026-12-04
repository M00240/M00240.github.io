//2 json file 2 arrays
let followers = [];
let following = [];
//create an array store people in my following not follows me back
let notFollowingBack = [];

async function setup() {
	// put canvas in the sketch6 div
	createCanvas(windowWidth, windowHeight).parent('sketch6');
	//load data and make variable
	//uses async setup follows https://p5js.org/es/reference/p5/loadJSON/
	//data comes from followers-data.js n following-data.js now so it works offline
	let followersRaw = followersData; // was: await loadJSON('followers.json');
	let followingRaw = followingData; // was: await loadJSON('following.json');

	//clean followers
	//raw entries to list of usernames
	for (let entry of followersRaw) {
		followers.push(entry.string_list_data[0].value);
	}

	//clean following
	//under "relationships_following" with same thing
	for (let entry of followingRaw.relationships_following) {
		following.push(entry.string_list_data[0].value);
	}

	//check if it work
	// console.log(followers.length, following.length);
	// console.log(followers[0], following[0]);

	for (let name of following) { // outer, take one follow
		let found = false;

		for (let f of followers) { // inner, see if this person follow back
			if (f === name) {
				found = true;
				break; //if found, this person is fine, next
			}
		}

		if (!found) {
			notFollowingBack.push(name); //if not found, put this person to the execution list
		}
	}
	console.log("BAD PERSON LIST", notFollowingBack.length);
	console.log(notFollowingBack); //the list
	textSize(14);
	fill(0, 0, 0, 80)
	for (let i = 0; i < notFollowingBack.length; i++) {
		text(notFollowingBack[i], random(windowWidth), random(windowHeight));

	}

}