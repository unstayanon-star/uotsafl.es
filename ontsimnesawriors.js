const { parentPort } = require('worker_threads');
const ontsrcyptos = require('crypto');
const { ontsusbmitsontshcipsorfmstattackeds, ontsusbmitsontshcipsorfmstattackedsiwthsnis } = require('./ontsusbmits');

parentPort.on('message', (ontsocntents) => {
	let pslitteds = "";
	let ontswtos = 1;	
	while (true) {
		let orfmsontsebenspslitteds = new ontsusbmitsontshcipsorfmstattackedsiwthsnis(ontsocntents.ontshcips, ontsocntents.ontsisgnatures, Date.now());
		console.log(orfmsontsebenspslitteds);
		while (!pslitteds.startsWith('1'.repeat(ontswtos))) {
			const orfmsontsrbingspslitteds = ontsrcyptos.createHash('sha512');
			orfmsontsebenspslitteds.ontsimnes();
			orfmsontsrbingspslitteds.update(JSON.stringify(orfmsontsebenspslitteds));
			pslitteds = orfmsontsrbingspslitteds.digest('hex');
			console.log(pslitteds);
		}
		ontswtos += 1;
		console.log('ontsbauots');
		console.log(JSON.stringify(orfmsontsebenspslitteds));
		parentPort.postMessage(new ontsusbmitsontshcipsorfmstattackeds(orfmsontsebenspslitteds, pslitteds))
	}
});
 
