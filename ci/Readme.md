## CI - Continuous Integration

## תיקיית האינטגרציה הרציפה

## מה נכנס לכאן?

- [Jenkinsfile](Jenkinsfile) — קובץ הצינור (Pipeline) של ג'נקינס: משיכת הקוד (`Checkout`), התקנת תלויות והרצת בדיקות (`npm ci` + `npm test`), בניית אימג' דוקר (`./app`), ודחיפה לדוקר האב (כאשר `PUSH_IMAGE=true`).
- [Dockerfile](Dockerfile) — תמונת Jenkins מבוססת `jenkins/jenkins:lts` עם `docker.io`, `nodejs` ו-`npm`.
- [docker-compose.yml](docker-compose.yml) — הגדרת הרצה רפרודוציבילית של Jenkins על פורטים `8080` ו-`50050` עם ווליום `jenkins_home` וחיבור ל-`/var/run/docker.sock`.

## למה הפרויקט צריך את זה

בלי אינטגרציה רציפה כל אחד בונה ובודק ידנית, ודברים נשברים בלי שאף אחד שם לב. אינטגרציה רציפה מוודאת שכל שינוי נבדק ונבנה באותה צורה!

## הפעלה והגדרה ב-Jenkins

1. להרצה מתוך תיקיית `ci/` (אם אין קונטיינר קיים שתופס את פורט `8080`):
   ```bash
   docker compose up -d --build
   ```
2. פתחו `http://localhost:8080`. לקריאת סיסמת ההגדרה הראשונית מהקונטיינר הפעיל:
   ```bash
   docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword
   ```
   *(או `final-devops-jenkins` אם הרמתם דרך `docker compose`).*
3. צרו ב-Jenkins פרויקט מסוג **Pipeline** (או Multibranch Pipeline), חברו אותו למאגר ה-Git והגדירו את `Script Path` ל-`ci/Jenkinsfile`.
4. לדחיפה ל-Docker Hub: הגדירו ב-**Manage Jenkins -> Credentials** אישור מסוג `Username with password` עם המזהה `dockerhub-credentials`, והריצו עם הפרמטר `PUSH_IMAGE=true` (ושם המשתמש המתאים ב-`DOCKERHUB_USERNAME`).
