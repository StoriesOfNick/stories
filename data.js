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
				'Sarayu turns down an outing because of the pandemic and urges her boyfriend, Nikhil, to be careful. That night, a strange caller claiming to be Yama Dharmaraja interrupts her sleep.',
				'The call grows harder to dismiss when the caller appears to know personal details and promises a chance to protect someone Sarayu loves.'
			]
		},
		{
			title: 'The Unwelcome Boon',
			text: [
				'Through a series of startling signs, Sarayu begins to take the visitor seriously. The warning becomes personal: her boyfriend and her best friend, Aditya, may both face danger because of careless choices.',
				'Sarayu is told she can save only one of them. Asked to choose, she refuses to value one friendship over the other.'
			]
		},
		{
			title: 'The Choice She Cannot Make',
			text: [
				'Sarayu pleads for both of her loved ones to be spared, but the caller insists that the consequences are beyond her control. Before she can make a choice, an unexpected message changes the course of the vision.',
				'Overwhelmed, she tries to call back—and then wakes to find that the frightening encounter may have been a dream.'
			]
		},
		{
			title: 'A Morning Reminder',
			text: [
				'Back in ordinary life, Sarayu checks that the dream’s details were not real and calls Nikhil. When he mentions his plans, she repeats her warning to take sensible precautions.',
				'The story closes with a reminder to avoid negligence, follow public-health guidance, and care for one another. This chaptered synopsis is based on the story by Aluvala Nikhil.',
			]
		}
	]
}];
function urlFor(id){return 'story.html?id='+encodeURIComponent(id)}function cover(s){return `<div class="cover" style="background:linear-gradient(145deg,${s.colors.join(',')})"><span class="cover-icon">${s.emoji}</span><span class="cover-title">${s.title}</span></div>`}function card(s){return `<a class="card" href="${urlFor(s.id)}">${cover(s)}<div class="card-body"><span class="tag">${s.genre}</span><h3>${s.title}</h3><p>${s.description}</p><div class="meta"><span>✦ ${s.author}</span><span>◷ ${s.minutes} min</span></div></div></a>`}function renderCards(el,stories){el.innerHTML=stories.length?stories.map(card).join(''):'<div class="empty">No stories found. Try another search or category.</div>'}function getStory(){return STORIES.find(s=>s.id===new URLSearchParams(location.search).get('id'))}function getChapter(){let n=Number(new URLSearchParams(location.search).get('chapter')||1);return Number.isInteger(n)&&n>0?n:1}function readUrl(s,n){return `read.html?id=${encodeURIComponent(s.id)}&chapter=${n}`}