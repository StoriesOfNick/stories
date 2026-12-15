const STORIES = [{
	id: 'negligence-covid19',
	title: 'Negligence',
	genre: 'Drama',
	emoji: '🕯️',
	colors: ['#31525b', '#92a9a0'],
	description: 'A young woman\'s unsettling dream reminds her loved ones to take pandemic precautions seriously.',
	author: 'Aluvala Nikhil',
	minutes: 5,
	chapters: [
		{
			title: 'A Midnight Warning',
			text: [
				'There is a girl named Sarayu. She is funny, lazy, and furious at times. She has a boyfriend named Nikhil and a best friend named Aditya. Sarayu and Aditya study engineering at the same college, while Nikhil is studying law.',
				'One day, Nikhil plans to go out and invites Sarayu along. She refuses because she is afraid of COVID-19 and tells him to be extremely careful. “You are the only hope for my life, like the North Star for sailors,” she says. She reminds him to wear a mask, keep his distance from others, and sanitize his hands regularly.',
				'It is a warm night. Sarayu is asleep in bed when her phone rings. The caller ID says Yama Dharmaraja from Yamapuri. She is startled, answers, and says, “I am sleeping. Call me later to play pranks.” Then she hangs up.',
				'Yama Dharmaraja calls again. Hesitantly, she answers: “Are you serious? Do you want to irritate me? Why are you calling again?”',
				'“This is not a prank call,” he replies. “I am not here to irritate you. I have very important news.”',
				'She sarcastically says, “Oh no, is it that important to me? Carry on, Mr. X.” He tells her he is Yama Dharmaraja, the God of Death. Sarayu yawns and asks him to stop playing games and let her sleep.',
				'Yama says he will give her proof. If she counts from one to three, the power in her house will go off. Sarayu counts, and the lights go out. She begins to wonder if he really is a god, but then says someone could simply have removed the fuse. She adds that she has no money to give him.',
				'Yama says he can transfer one lakh rupees without needing her account number. Sarayu says she does not want money. He asks whether knowing her date of birth would convince her. She agrees, and he tells her that she was born on 18 July 2000 and that the money has already been transferred.',
				'Shocked, Sarayu checks her phone but sees no bank message. It is midnight, when bank transactions are paused for an hour, so she has no proof that the money arrived. Yama seems not to know about the bank’s transaction hours, and the call ends.'
			]
		},
		{
			title: 'The Unwelcome Boon',
			text: [
				'At five in the morning, with a cool breeze and fog outside, Sarayu’s phone rings again. This time the caller is Chitragupta, Yama’s assistant. Yama tells her to check her bank balance. She does, and finds that it has increased by one lakh rupees.',
				'“Why should I believe you?” she asks. Yama says she is a devoted worshipper of his father. Sarayu asks who his father is. “Lord Surya,” he replies. She does not understand, so he explains that Surya is the Sun she sees each morning and speaks to about her problems.',
				'Sarayu is still confused. Yama explains that he has important news about a lifeline, but first she must believe who he is. She protests that a private number and a caller-ID name are not enough proof, and asks him to let her study for a mathematics test.',
				'Yama says he has come to offer her a chance, but she keeps telling him to stop. Sarayu gets angry and demands a tiffin of Maggi. In her thoughts she jokes that Indian mothers do not let dosa batter go to waste unless something serious happens.',
				'She goes to the kitchen, where her mother has made Maggi. Sarayu asks why there is no dosa as planned. Her mother says the batter has spoiled and is not safe to eat. Sarayu rushes to call Yama. Hearing her breathless voice, he laughs. She asks him to get her a holiday, and he grants it.',
				'A message appears in her class group: “Today is a holiday due to some strike.” Sarayu asks why Yama is speaking to her and why he mentioned worshipping the Sun. He calls her one of his father’s favorite devotees and says the boon he is offering is conditional. It is a chance to save one dear person, though it will be a curse for the other.',
				'Yama asks Sarayu to be brave. He says human carelessness has kept him busy during the pandemic: people have ignored doctors’ rules meant to protect them, and many have died. He asks about Nikhil. Sarayu explains that Nikhil is her boyfriend, then confirms that Aditya is her best friend.'
			]
		},
		{
			title: 'The Choice She Cannot Make',
			text: [
				'Yama asks Sarayu a series of questions. Who is more disciplined? She says they are both equally disciplined. Who is good to her? Both are equally good. Who follows the rules? She admits that neither of them follows every rule—and neither does she—and apologizes.',
				'Impressed by her honesty, Yama asks who matters more. Sarayu says they are both important. He tells her she must choose one and explain why.',
				'“My lord, they are my two eyes. Without both eyes, we cannot see the Earth beautifully. One protects me, one fights for me. One cares for me and one shouts at me because they care. They both show me love and affection. I cannot live with either of them missing. Why are you asking me this?”',
				'Yama tells her the boon means she can save only one, because both Nikhil and Aditya are going to get COVID-19. Sarayu cries and asks why he chose them. He says their negligence is the reason and that he cannot change it.',
				'She asks why he warned her in advance if she can save only one. Yama says the boon is a chance to choose, given by his father, and he needs a name. Sarayu says she cannot see the Earth with one eye and cannot decide. Yama insists that she must.',
				'“I cannot name only one of them to save,” Sarayu says. “Take my life instead and let them both live.”',
				'Chitragupta tells Yama that Nikhil is going to die in an accident within minutes. Yama tells Sarayu that her boon has been fulfilled without her decision, then hangs up.',
				'Sarayu tries to call the number back, but a message tells her to check the number. She begins to cry.'
			]
		},
		{
			title: 'A Morning Reminder',
			text: [
				'Suddenly, Sarayu wakes to her mother calling her in the morning. It was a dream. Still, she checks Google Pay and finds her balance is normal. She asks her mother what is for tiffin, and her mother says dosa.',
				'Sarayu calls Nikhil to make sure he is all right. He answers, wondering why she called so early and whether something is wrong. She says she only wanted to talk and asks about his plans for the day.',
				'“I am going to the mall to enjoy myself,” Nikhil says.',
				'“Be safe. Take your mask and sanitizer with you,” Sarayu warns him.',
				'“Nothing will happen to me, Sarayu. Be cool.”',
				'“You need to take me seriously.”',
				'“Okay, I will take all the precautions. Just cool down,” he replies.',
				'Moral: Do not neglect masks and social distancing. Anything can happen beyond our control. Be good always.',
				'Written by Aluvala Nikhil.'
			]
		}
	]
}];
function urlFor(id){return 'story.html?id='+encodeURIComponent(id)}function cover(s){return `<div class="cover" style="background:linear-gradient(145deg,${s.colors.join(',')})"><span class="cover-icon">${s.emoji}</span><span class="cover-title">${s.title}</span></div>`}function card(s){return `<a class="card" href="${urlFor(s.id)}">${cover(s)}<div class="card-body"><span class="tag">${s.genre}</span><h3>${s.title}</h3><p>${s.description}</p><div class="meta"><span>✦ ${s.author}</span><span>◷ ${s.minutes} min</span></div></div></a>`}function renderCards(el,stories){el.innerHTML=stories.length?stories.map(card).join(''):'<div class="empty">No stories found. Try another search or category.</div>'}function getStory(){return STORIES.find(s=>s.id===new URLSearchParams(location.search).get('id'))}function getChapter(){let n=Number(new URLSearchParams(location.search).get('chapter')||1);return Number.isInteger(n)&&n>0?n:1}function readUrl(s,n){return `read.html?id=${encodeURIComponent(s.id)}&chapter=${n}`}