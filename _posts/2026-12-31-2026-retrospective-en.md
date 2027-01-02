---
title: '2026 in Review: The Fastest Year of My Life + Rambling About AI'
date: 2026-12-31
permalink: /posts/2026/12/31/en/
lang: en
ref: 2026-retrospective
excerpt: 'I started a new job early this year, and the days were so fast, busy, and repetitive that I barely know what I did with them. Now a whole year is gone.'
categories:
  - blog
tags:
  - 회고
---

## Contents

- [Looking back at last year's goals](#goals-2026)
- [Work](#work)
- [Leisure](#leisure)
- [Rambling about AI](#ai)
- [Things I built](#projects)
- [Goals for 2027](#goals-2027)

---

I started a new job early this year, and the days were so fast, busy, and repetitive that I barely know what I did with them. Now a whole year is gone. It was the fastest year of my life, to the point where I wonder if time has ever gone by this quickly. I feel like I did a lot, but nothing in particular comes to mind, so I'm going to walk back through it step by step.

## First, the 2026 goals from last year's retrospective {#goals-2026}

[2025 in Review: Finally Graduating After Seven Years of College]({% post_url 2026-01-01-2025-retrospective-en %})

**Keep studying Japanese until I can read and speak on trips without a translator.**

I went to Japan in August, and I can now handle simple exchanges like ordering, introducing myself, and talking about what I'd been doing on the trip. Congrats to me.

A few times mid-conversation I didn't know a word and had to look it up in a dictionary. But I could count on my fingers the times I ran a whole sentence through a translator.

**Settle in at work and pull my own weight.**

Nothing I worked on slipped its schedule, but there was very little that was both collaborative and led by me.. so it's a shame I can't say this one with confidence.

**Every now and then, picture myself one year and five years from now.**

Back in early 2026, I bet I had no idea the world would change like this.

- For one year out, I pictured myself doing my job well and taking on work with more responsibility.
- Five years out, I don't really know. Will I still be at the same company? I'm not even sure I'll still be a developer.

**Go running every morning.**

I worked out every morning instead of running. As for running, I overdid it once and hurt my ankle, rested for a while, and now I just jog lazily on the occasional weekend.

**Ride one more long-distance cycling route in Korea over a holiday, any route.**

I did three. Mwahaha.

- Geumgang Bike Path
- Ocheon Bike Path
- Bukhangang Bike Path

I recommend the Bukhangang one. The path is well maintained and there's a lot to see.

**Stay curious and keep exploring.**

I think I did. At work I volunteered for gray-area problems: finding out why heap usage kept creeping up, patching code with subtle latent bugs, working out why a log alert was firing, and asking around to track down the cause of mystery errors. Outside work, I built all sorts of things with my AI subscriptions.

**Get good enough to solve Baekjoon Gold 1 problems with ease.**

Wow.. I haven't done a single one since I started working. The last time was February 1 this year, lol

<figure class="single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/01.webp" alt="Baekjoon activity graph, 2025 to 2026" width="1400" height="580" loading="lazy">
</figure>

**Be a consistent person.**

This one is really hard. I wanted to be someone who thinks and acts consistently, minus the bare minimum of social mask each situation calls for. I think I mostly was, but there were a few times I wasn't, and that bugs me. To get there, I think it's important to spend time with other people and work out who I am and what I value. But;; I've always liked holing up at home and keeping myself entertained, so I never had a chance to meet people regularly.

## Work {#work}

I joined as a backend developer, the job I'd hoped for, and worked full time. I was on an internal platform backend team, then moved to the insurance backend in September. I got to build services that sit closer to users, and because they also connect to outside partners, I spent a lot of energy on errors I couldn't control.

The codebase was as massive as I'd expected, but it's split into microservices by service and role (an API repo for service A, a batch repo for service B, and so on), so it wasn't absurdly huge. That didn't make it easy to understand, though. When I had to add a new feature, I'd flounder as if I were lost, not knowing where to put it. I bombarded AI and my teammates with questions and picked up a lot, not just about the code but also about the domain, our internal platforms, and how to use them. Looking back, I remember most of the questions I asked my teammates, but I can't really recall what I learned through AI. Maybe I've internalized it..?

I thought I'd never have anything to do with frontend, but we have to give our planners an admin tool to control the systems we build, so backend developers need to be able to make a frontend too. AI does it really well now, but it makes me wonder how people managed in the romantic old days. Maybe that's why the admin's usability is terrible, haha. It makes sense. It naturally falls down the priority list, and it was probably built on the principle that an admin just has to work as intended, one way or another, with usability left for later.. But every time I saw an operational issue caused by an admin that was hard to use, I thought we could do better. I kept quiet because I figured I didn't know enough yet, but I should have volunteered.

I learned a lot technically too. I dealt with Java code for the first time, a framework called WebFlux, and things I'd only vaguely known about, like Kubernetes, Helm, Kafka, and the JVM. Each time I studied up, and bit by bit I'm learning what runs how. One thing I felt for sure is how much it helped to have taken all the fundamentals in college: OS, computer architecture, networking, and computer security. Many of the things people discuss at work as a given have concepts from those courses built in (routers connect different networks and switches forward traffic within the same one, like an internal network, L7 is the application layer so it allows finer control, strange things like lost cache updates can happen when multiple threads access something at once, private IP ranges, and so on). There's barely enough time at work to learn the internal platforms, the domain, and the codebase. Because I came in already knowing some of the groundwork, I think I could absorb unfamiliar things fairly comfortably.

The hardest part was building up the background behind the code, meaning domain knowledge, including the decisions that were made. When you're told to build something and have no context at all, it's tough to work out what goes where and how. And when I tried to learn the background, well.. I didn't know where to look, and if there were no comments and nothing relevant in the commit messages or PRs, I was stuck. Still, AI that digs through the whole wiki sometimes turned up what I couldn't find myself, like why something ended up this way or what the background of a task was, and that helped. Even so, I still don't understand this massive codebase. I probably don't even know 5% of it.. I meant to make time here and there to follow the logic from end to end, but for some reason I was so busy acting busy that I rarely did, which is a shame. Funnily enough, a good time to gain experience is when something breaks in production. While I'm sweating and scrambling to fix it, it suddenly clicks why the thing was built that way.

Sigh.. and the security patches.. From November we were shipping vulnerability patches as often as twice a week, and it was truly painful. Microservices have their strengths, but you have that many more units to deploy, and if dependencies aren't managed in one place, patching and deploying turns into physical suffering. Do we really need microservices? Wouldn't a monolith work? My team and I thought about this a lot at the end of the year. It also struck me that microservices might be adopted for organizational reasons as well as technical ones. When a team gets split up in a reshuffle, it may be easier to divide the modules that land in the gray area. Imagine having to take along a monolith with everything stuck together, ugh...

<figure class="single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/02.webp" alt="Modern Application Architecture meme" width="1222" height="766" loading="lazy">
  <figcaption>So true lol</figcaption>
</figure>

In conclusion, as AI advances, I think it'll become more important to grasp the overall flow and how each module fits into the big picture than to know the detailed code logic.

## Leisure {#leisure}

I feel like I did a lot of things, so let me go through them one by one.

### Band

Playing guitar alone at home made me want to play with other people, so in July I joined the company band club, practiced with them, and performed in December.

The show was so hectic and I was so nervous that I don't even know how I got through it. During my solo I got nervous and sped up all by myself, which I regret. Still, the thrill when it ended felt great, and I want to do one more show next year. I'm a huge fan of THORNAPPLE, so I'd love to put together and perform a set of nothing but THORNAPPLE songs.

<figure class="slide" tabindex="0" aria-label="Band show and practice (scroll sideways)">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/03.webp" alt="Band show and practice 1" width="789" height="1011" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/04.webp" alt="Band show and practice 2" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/05.webp" alt="Band show and practice 3" width="1400" height="1050" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/06.webp" alt="Band show and practice 4" width="1400" height="1108" loading="lazy">
</figure>

### Exercise

I'd already been keeping this up, and I like living by routine, so I worked out before work on almost every weekday. Except when I was traveling, had drunk a ridiculous amount the night before, or was sick, I think I did at least a little. The company gym is the best!!

<figure class="slide" tabindex="0" aria-label="Workout log, January to June 2026 (scroll sideways)">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/07.webp" alt="Workout log, January to June 2026 1" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/08.webp" alt="Workout log, January to June 2026 2" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/09.webp" alt="Workout log, January to June 2026 3" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/10.webp" alt="Workout log, January to June 2026 4" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/11.webp" alt="Workout log, January to June 2026 5" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/12.webp" alt="Workout log, January to June 2026 6" width="1073" height="1341" loading="lazy">
</figure>

<figure class="slide" tabindex="0" aria-label="Workout log, July to December 2026 (scroll sideways)">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/13.webp" alt="Workout log, July to December 2026 1" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/14.webp" alt="Workout log, July to December 2026 2" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/15.webp" alt="Workout log, July to December 2026 3" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/16.webp" alt="Workout log, July to December 2026 4" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/17.webp" alt="Workout log, July to December 2026 5" width="1073" height="1341" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/18.webp" alt="Workout log, July to December 2026 6" width="1073" height="1341" loading="lazy">
</figure>

I also want to try a triathlon, so in November I started swimming twice a week, on Tuesdays and Thursdays (which is why the Tuesday and Thursday workouts disappear from November). The easiest level is a 750m swim, a 20km ride, and a 5km run, so everything except the swim looks doable. But right now I'm gasping after just 25m, so can I really make it through 750m without collapsing.. For now, I'm aiming for next summer!

### Books

I didn't read much this year. A few technical books, some Keigo novels, *Kafka on the Shore*, and recently volume 1 of *Anna Karenina*. *Anna Karenina* is as gripping as a TV drama, so I plan to read the rest soon. Keigo Higashino passed away this year, and it was really sad to see my favorite author go.

<figure class="half single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/19.webp" alt="Monthly reading stats for 2026" width="788" height="1150" loading="lazy">
</figure>

### Cooking

I didn't want to spend money on delivery, and I wanted to learn how to cook, so I made a little something every weekend. Yours truly is crazy about chicken, so it's almost all boneless chicken thigh, rotating between soy sauce and gochujang. Ingredients cost more than I expected, and if I count the time spent shopping and cooking, I'm not sure it's really economical. But it's fun, so I'll keep doing it.

<figure class="slide" tabindex="0" aria-label="Home-cooked meal (scroll sideways)">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/20.webp" alt="Home-cooked meal 1" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/21.webp" alt="Home-cooked meal 2" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/22.webp" alt="Home-cooked meal 3" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/23.webp" alt="Home-cooked meal 4" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/24.webp" alt="Home-cooked meal 5" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/25.webp" alt="Home-cooked meal 6" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/26.webp" alt="Home-cooked meal 7" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/27.webp" alt="Home-cooked meal 8" width="1050" height="1400" loading="lazy">
</figure>

<figure class="slide" tabindex="0" aria-label="Home-cooked meal (scroll sideways)">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/28.webp" alt="Home-cooked meal 1" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/29.webp" alt="Home-cooked meal 2" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/30.webp" alt="Home-cooked meal 3" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/31.webp" alt="Home-cooked meal 4" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/32.webp" alt="Home-cooked meal 5" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/33.webp" alt="Home-cooked meal 6" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/34.webp" alt="Home-cooked meal 7" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/35.webp" alt="Home-cooked meal 8" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/36.webp" alt="Home-cooked meal 9" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/37.webp" alt="Home-cooked meal 10" width="1050" height="1400" loading="lazy">
</figure>

### Travel

A few weeks beforehand, it tends to just come to me that this is when I should travel. So instead of finding someone to go with and matching schedules, I usually take off on my own. This year too, I went to Osaka in the heat of August. I also rode a bike around Kyoto. The buildings are low so you can see a lot of sky, and the weather was clear, which made it perfect for enjoying the scenery. Looking back, it was around 38°C in Kyoto at the time, and it's a miracle I didn't get heatstroke riding around Kinkaku-ji and everywhere else for half the day.

<figure class="half">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/38.webp" alt="Trip to Osaka and Kyoto 1" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/39.webp" alt="Trip to Osaka and Kyoto 2" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/40.webp" alt="Trip to Osaka and Kyoto 3" width="1050" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/41.webp" alt="Trip to Osaka and Kyoto 4" width="1050" height="1400" loading="lazy">
</figure>

I also went on a winter ski trip with friends who joined the company at the same time as me. I skied for the first time in ages and had a great time. Besides the trip, they kept inviting me to group activities, planning them, and running them, while all I had to do was enjoy myself. I'm really grateful.

<figure class="single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/42.webp" alt="Ski trip with colleagues who joined at the same time" width="1400" height="1050" loading="lazy">
</figure>

### Study

As always, squeezing everything I can out of Malhaeboka (epop).

Japanese was on and off.. I memorized words and practiced reading sentences.

<figure class="half single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/43.webp" alt="Malhaeboka (epop) 2026 year-end summary" width="900" height="1604" loading="lazy">
  <figcaption>3 days short, so close</figcaption>
</figure>

## Rambling about AI {#ai}

I used AI a lot this year, both at work and personally, so here are some recent thoughts in no particular order.

First, I think the amount a junior has to understand and deliver has grown. If a first-year developer used to be expected to do 1, now it feels like 5 or more is what people want. Just compare Karrot's [2021 backend intern posting](https://linkareer.com/activity/66999) with its [2026 backend intern posting](https://linkareer.com/activity/365384). The newer one explicitly asks for a broader range of technologies and for experience delivering a service and running it yourself.

<figure class="single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/44.webp" alt="Karrot 2021 backend intern posting" width="938" height="556" loading="lazy">
  <figcaption>Karrot, 2021 posting</figcaption>
</figure>

<figure class="single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/45.webp" alt="Karrot 2026 backend intern posting 1" width="1329" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/46.webp" alt="Karrot 2026 backend intern posting 2" width="1392" height="658" loading="lazy">
  <figcaption>Karrot, 2026 posting<br>They used to look for people who had done toy projects. Now they want people who have built and run a service with real users</figcaption>
</figure>

Or just look at Wrtn's developer intern posting that caused a stir not long ago, lol

<figure class="single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/47.webp" alt="Wrtn developer intern posting" width="1200" height="873" loading="lazy">
</figure>

As expectations rise like this, we have to write more code and ship it faster, and I feel the code isn't being verified well as a result. My teammates and I are all running this development cycle, so we produce so much code that it's hard to review it properly. If we did review it properly, features wouldn't go out on the scheduled release date. In the first half of the year, I'd at least go through AI-generated code piece by piece, ask questions until I understood it, and then ask my teammates for a review. Now, more often than not, I just open the PR and then look at the diff commit by commit. I think I ended up just handing it over because of the fatigue of having to read all that code, along with my growing trust in AI. Little by little, I've stopped verifying as rigorously as I used to.

What really bothers me is that the **opportunity** to build code-reading skills is disappearing, and so is the **need** for them. I expect this to shrink even further as AI gets more capable. For example, when someone opens a PR full of rambling comments, premature abstractions, and refactors that extract functions, it's hard for me to say whether the structure is appropriate or, if it isn't, how it could be improved. To have an opinion, I think you need to have done similar work and run into the inefficient parts, at least indirectly. But I've been coding with AI and getting reviews from AI since the day I joined, so it's hard to develop that kind of judgment. I code with AI, get reviewed by AI, ask AI to review the review, and fix the code. Somewhere in the middle of that I wonder, 'What exactly am I doing?' On top of that, the need to read code may disappear too. When coding with AI, is there any point in preventing antipatterns like messy comments or hasty abstractions? Isn't it just to make the code look nice to our eyes? Even if it isn't, maybe a clean structure only saves some of the tokens AI would use. Even if the code is messy, suppose we had AI overhaul the entire codebase so that it does the same thing. Couldn't AI then maintain it well without us stepping in? It can't do that now, of course, but once the models get better, maybe you could just tell one to refactor everything from scratch and it would do a good job.

Half joking and half serious, I go around saying, 'If only I'd been born 20 years earlier, I would have had so much fun as a developer.' I like debating things like whether to indent with spaces or tabs, whether to use vim, which language, framework, or library to choose, and how best to refactor. Now it all seems pointless. You just ask in the terminal, and it makes you the library, the feature, or the whole service.

If there's a part I still find fun, it's designing systems at a higher level and building all sorts of things. In a way it feels like I got pushed up here by force because AI does all the low-level coding, but being a kind of development planner isn't so bad. Still, as my scope widens, I can't shake the feeling that what I'm building is a castle on sand. I think people used to take on this kind of role only after some years on the job, once they could write code reasonably well, had built up knowledge of the team's main frameworks and libraries, and had gotten familiar with their domain. But here I am, a first-year with no framework or library knowledge, migrating legacy repos and even building our own tools to verify the work. Problems are bound to come up, right? I design things so they can be rolled back when that happens, and I work hoping it never does.

<figure>
  <iframe src="https://www.youtube.com/embed/atejdWTUuuE" title="AI가 싹 바꿔버린 개발자의 업무들.. 5년차 개발자의 2026년 회고" style="width: 100%; aspect-ratio: 16 / 9; border: 0;" loading="lazy" allowfullscreen></iframe>
  <figcaption>A video I relate to (in Korean)</figcaption>
</figure>

If there's one thing I've felt as the world advances like this, it's that thinking for yourself is going to matter more. This year I used AI deeply, at work of course, but also in some fairly private areas. I thought AI was letting me make better decisions in most cases, and that it was making me more productive. But then I started to question whether these were really decisions I had thought through and made. Did I just hand them to AI because I didn't want to think? Then how far can I delegate? How can I be sure that a decision I made on my own would have turned out badly? Once you start delegating small things, you get hooked on the convenience and want to hand over the big decisions too. If I outsource not just knowledge but all of my thinking, what value does the individual have at that point?

In the second half of the year especially, I thought a few times about whether I should keep being a developer. It was the job I wanted in college, but AI has more or less forcibly taken away(?) the joy of learning and applying things, and my interest has faded. I like physical work, so I thought about what other jobs might interest me. Running a guesthouse along a long-distance cycling route came to mind, and so did being a firefighter. I'm not saying I'm going to do it. Just a what if..?

I want to be someone with my own tastes and unshakable convictions. Maybe it's a last-ditch struggle to keep everything from being replaced by a superior AI. AI might solve every problem and bring a utopia where work is just a hobby and everyone lives in abundance. Or AI might become the exclusive property of a few, and the public might be left with mediocre models or lose access to AI altogether. Even just to prepare for that, I think we need to avoid entrusting everything to AI, hold on to our own core, and practice making decisions, deliberately if we have to.

These days the attitude that 'nothing happens unless you act' seems more important than ever. Trying and failing has never been this cheap, and we can now try out whatever we think of. At work, in relationships, in hobbies, in anything, I think what matters is finding the courage to try, getting knocked down, learning from the feedback, and trying again. If you live thinking that AI will take everyone's job and everything will lose its meaning, it's a waste of each day. I'd rather think about the positive side, where things we couldn't do become possible, and live each day without regrets.

So next year I want to spend less time alone and meet all kinds of people. When I'm alone, my thinking tends to get isolated and rigid. By talking with others and sharing ideas, I want to broaden my perspective and also settle my own thoughts. People say that these days the ones who survive are those with likes and dislikes, who feel discomfort, have taste, and build things because of it. I plan to stay light on my feet and poke around here and there. So next year I'm thinking of going to a language exchange meetup and joining a table tennis club. I'll keep reading too, and diligently steal other people's ideas. Who knows, maybe I'll find my next job.

## Things I built {#projects}

Whenever an idea comes to mind, I throw something together for fun. Have a look around. Maybe there's something useful for you?

- [Adulting Guide](https://adulting.gwanho.com): A hub of real-life guides for people in their 20s, covering everything you need as an adult, from living alone, managing money, and getting a job to health and relationships
- [Lingo Lens](https://chromewebstore.google.com/detail/lingo-lens/mnehecopfkjmgigoifmmjdkffhaahndf): Turns websites into the language you want to learn and explains the meaning of each word
- [CS Quiz](https://cs-quiz.gwanho.com): Computer science quizzes
- [Korean Resume Builder](https://resume.gwanho.com): A resume builder tailored to Korean
- [Just Water-Gazing](https://mulmeong.gwanho.com): Healing
- [Browser Fingerprint Lab](https://fingerprint.gwanho.com): What can be learned just from your browser opening a page
- [JDDD Architecture](https://jddd.gwanho.com): A backend portfolio that proves a job posting's problems with real architecture and experiments.
- [KR Breach Archive](https://kr-breach-archive.gwanho.com): An open archive of security breaches and personal data leaks at Korean companies, recording the date, the data leaked, the scale, and the response.

## So what are the goals for 2027? {#goals-2027}

- Pass the July JLPT N2 with a score of 100 or higher
- Take on the easiest triathlon level in summer
- Read 10 books
- Pull my own weight at work
  - Don't throw code out irresponsibly. Even if I don't know the details, understand it well enough to explain what it does
  - Be able to estimate where and what went wrong when an error occurs
- Talk with 100 new people
- Get a taste of touring Japan, maybe a loop around Fukuoka?
- Just have fun every day and live without regrets

---

On social media I saw people giving AI an empty case and asking it to fill it with things that symbolize them. It looked fun, so I tried it. It's scary good.

<figure class="half">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/48.webp" alt="Case filled by AI with things that symbolize me 1" width="678" height="1400" loading="lazy">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/49.webp" alt="Case filled by AI with things that symbolize me 2" width="1024" height="1322" loading="lazy">
</figure>

<figure class="half single">
  <img src="{{ site.baseurl }}/contents/images/2026-retrospective/50.webp" alt="Empty case" width="335" height="433" loading="lazy">
  <figcaption>What is your case filled with,<br>and what do you want to fill it with?</figcaption>
</figure>
