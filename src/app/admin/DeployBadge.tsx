/**
 * "Main is waqt KAUN SE server par hun?"
 *
 * Ek hi code do jagah chal sakta hai — purana Vercel account aur spare
 * wala. Dono ke safhay bilkul ek jaise dikhte hain aur dono ek hi
 * database se baat karte hain. Aisi soorat mein sab se bari ghalti ye
 * hoti hai ke aap spare par baithe kuch badal rahe hon aur samajh rahe
 * hon ke purane par hain (ya ulta).
 *
 * Is liye jahan DEPLOY_NAAM likha ho, wahan screen ke kone mein uska naam
 * hamesha nazar aata rahega.
 *
 * Istemal:
 *   DEPLOY_NAAM=SPARE     spare account par (peela nishan)
 *   DEPLOY_NAAM=PURANA    purane account par (sabz nishan)
 *   (kuch na likhein)     koi nishan nahi — safha bilkul pehle jaisa
 *
 * Ye sirf admin ke safhon par hai. Customer ka tracking page is se
 * bilkul nahi badalta.
 */

export function DeployBadge() {
  const naam = (process.env.DEPLOY_NAAM || '').trim()
  if (!naam) return null

  // Spare ko peela rakhte hain — nazar foran us par jati hai, aur yaad
  // rehta hai ke ye arzi (temporary) jagah hai.
  const qism = /spare|backup|test/i.test(naam) ? 'spare' : 'asli'

  return (
    <span className="adm-deploy-chip" data-qism={qism} title="Ye kaun sa deployment hai">
      {naam}
    </span>
  )
}
