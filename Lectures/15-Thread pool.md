
---


## 1-Recap

![[Pasted image 20261204005904.png]]

![[Pasted image 20261204010839.png]]

![[Pasted image 20261204010910.png]]

![[Pasted image 20261204010932.png]]


## 2-Thread pool

ال thread pool هيا عبارة عن data structure 

![[Pasted image 20261204012832.png]]

دي كده مشكلة انا عندي CPU Load عالي جدا 

كل شويه بعمل object وادمره 

![[Pasted image 20261204013006.png]]

هعمل مثلا 2 object كل واحد بيشيل thread 

وعندي 6 functions عايز انفذهم هعمل ايه ؟

هاخد ال 6 واعمل ليهم rotate على ال 2 threads بتاعتي 

![[Pasted image 20261204013136.png]]

لو فيه وحده فيها while(1)  هتكون مشكلة كبيره لانه هيكون عندي thread من الاتنين واقفه مش بتعمل حاجة 

![[Pasted image 20261204013245.png]]

لو هتنفذ كود كتير هتكون مشكلة برضوا 

![[Pasted image 20261204013342.png]]


![[Pasted image 20261204013550.png]]

كده ال max اني هعمل 4 order في نفس الوقت 

ال thread pool هيا عبارة عن thread اساسيه parent راحت قومت threads تاينه احنا بنسميهم tasks 

الفكرة الاساسيه هنا انه انا مش كل شويه بعمل create ل thread جديدة 

ده لو عايز اعمل limit لل program بتاعك يشتغل على عدد معين من ال threads بس 

ال linker بيعمل run على thread وحده على طول علشان كده هو بيطول 

```

make -j4
```

كده بقله اعمل عملية ال compilation على 4 cores فقط 

لو فيه thread عايشة على طول اكيد مش هينفع هنا اعمل thread pool لانه كده هتكون مشكلة 

لو thread فيها while(1) مثلا هيكون غلط تماما 

![[Pasted image 20261204014903.png]]


ال hardware_concurrency دي عبارة عن static function ممكن اعمل لها call من غير object 

![[Pasted image 20261204015122.png]]

![[Pasted image 20261204015142.png]]

بس في الloop مش هتفرق كتير هو هيشتغل على ال i على طول 

![[Pasted image 20261204015339.png]]

![[Pasted image 20261204015755.png]]


![[Pasted image 20261204015921.png]]


![[Pasted image 20261204020024.png]]

![[Pasted image 20261204020113.png]]

![[Pasted image 20261204020149.png]]

![[Pasted image 20261204020226.png]]

![[Pasted image 20261204020406.png]]

كده هيعدي برضوا 

ممكن احط & بدل this برضوا هيشتغل عادي 

![[Pasted image 20261204020644.png]]

![[Pasted image 20261204020721.png]]

![[Pasted image 20261204020751.png]]


![[Pasted image 20261204095940.png]]


![[Pasted image 20261204100036.png]]

ممكن استقبله ك reference   بدل std::move 


![[Pasted image 20261204100403.png]]


![[Pasted image 20261204100507.png]]


ممكن تعمل كده وتشيل السطر رقم 30 خالص 

من هنا نبدأ نحصل شوية حاجات احنا عملناها غلط 

![[Pasted image 20261204100802.png]]


![[Pasted image 20261204101119.png]]


مش هينفع اعمل الorder بره علشان يفضل عايش معايا 

![[Pasted image 20261204101454.png]]


![[Pasted image 20261204101613.png]]

![[Pasted image 20261204101634.png]]

هنا عندنا مشكلة ساعات مش بيكون فيه order فبندي الworker حاجة empty فبيضرب 

![[Pasted image 20261204101907.png]]

![[Pasted image 20261204101945.png]]

![[Pasted image 20261204102033.png]]

![[Pasted image 20261204102147.png]]

انا عامل 8 order لكن اللي اتنفذ 3 بس 

كده محتاجين prediction 

![[Pasted image 20261204102344.png]]

![[Pasted image 20261204102534.png]]

هنشيل الshutdown من هنا 

![[Pasted image 20261204102600.png]]

واحطه هنا في الاخر 


![[Pasted image 20261204102640.png]]


![[Pasted image 20261204102757.png]]

بس هو هنا راح طلعها فوق تاني علشان هو stuck بس برضوا مش احسن حل 

![[Pasted image 20261204102848.png]]

كده احسن طريقة 

![[Pasted image 20261204102954.png]]


بص على سطر رقم 29 علشان معملش copy كل شويه 

![[Pasted image 20261204110242.png]]

كده ال 8 هيشتغلوا على طول 

دلوقت انا عايز انه كل worker لما يخلص يقلي انا خلصت 

![[Pasted image 20261204110847.png]]

عملتها كده علشان هو مانع الimplicit casting 

![[Pasted image 20261204110916.png]]


مش هينفع ابعت lambda لازم ابعت حاجة من نوع package task 

انا هنا ال package task حطت الحاجة لكن انا مش معايا ال promise 

![[Pasted image 20261204111354.png]]

```c++
#include <iostream>

#include <thread>

#include <mutex>

#include <condition_variable>

#include <vector>

#include <algorithm>

#include <chrono>

#include <functional>

#include <queue>

#include <syncstream>

#include <future>

  

class ThreadPool {

public:

ThreadPool(size_t numberThreads = std::thread::hardware_concurrency())

{

/* safety if the numberThreads is equal zero */

numberThreads = std::max<size_t>(1u, numberThreads);

for(size_t i = 0; i < numberThreads; i++)

{

_threads.emplace_back([this](){

std::packaged_task<int()> order;

while(true) {

{

std::unique_lock<std::mutex>lck {_mx};

_cv.wait(lck, [this](){

return !_tasks.empty() || _shutdown;

});

if((_shutdown == true) && (_tasks.empty())) return;

order = std::move(_tasks.front());

_tasks.pop();

}

order();

std::this_thread::sleep_for(std::chrono::seconds(2));

}

});

}

}

  

void TakeTheOrder(std::packaged_task<int()> task) {

{

std::lock_guard<std::mutex> lck{_mx};

_tasks.emplace(std::move(task));

}

_cv.notify_one();

}

  

~ThreadPool() {

_shutdown = true;

std::for_each(_threads.begin(), _threads.end(), [](std::thread& t) { t.join();});

}

  

private:

std::vector<std::thread> _threads;

std::queue<std::packaged_task<int()>> _tasks;

bool _shutdown = false;

std::condition_variable _cv;

std::mutex _mx;

};

  

/* Waiter (main thread) */

int main(void)

{

ThreadPool pool{4};

std::queue<std::future<int>> order_return;

for(int id = 1; id <= 8; id++)

{

std::packaged_task<int()> pck{[id](){

std::osyncstream(std::cout) << "Worker " << id << std::endl;

return id;

}};

order_return.emplace(pck.get_future());

pool.TakeTheOrder(std::move(pck));

}

  

while(!order_return.empty())

{

std::osyncstream(std::cout) << "Order received " << order_return.front().get() << '\n';

order_return.pop();

}

  

while(1);

/* i need each worker to return a value which represent the dish to give it to the customer */

} /* Shutdown all workers */
```


بص ده كده الكود كامل تعالا نشرحه 

![[Pasted image 20261204125432.png]]


![[Pasted image 20261204125504.png]]

![[Pasted image 20261204125730.png]]

![[Pasted image 20261204125759.png]]

![[Pasted image 20261204125837.png]]

![[Pasted image 20261204125910.png]]

![[Pasted image 20261204131628.png]]

![[Pasted image 20261204131721.png]]

![[Pasted image 20261204131743.png]]

![[Pasted image 20261204131844.png]]

![[Pasted image 20261204131946.png]]

![[Pasted image 20261204132017.png]]

![[Pasted image 20261204132109.png]]

![[Pasted image 20261204132131.png]]

![[Pasted image 20261204132209.png]]

![[Pasted image 20261204132248.png]]

![[Pasted image 20261204132313.png]]

![[Pasted image 20261204132403.png]]

![[Pasted image 20261204132428.png]]

![[Pasted image 20261204132444.png]]

![[Pasted image 20261204132528.png]]

![[Pasted image 20261204132556.png]]

![[Pasted image 20261204132716.png]]

![[Pasted image 20261204132733.png]]

![[Pasted image 20261204132800.png]]

![[Pasted image 20261204132813.png]]

![[Pasted image 20261204132830.png]]

![[Pasted image 20261204132931.png]]

![[Pasted image 20261204133001.png]]

![[Pasted image 20261204133016.png]]

![[Pasted image 20261204133035.png]]

![[Pasted image 20261204133045.png]]

![[Pasted image 20261204133235.png]]

![[Pasted image 20261204133307.png]]

![[Pasted image 20261204133322.png]]

![[Pasted image 20261204133354.png]]

![[Pasted image 20261204133415.png]]

![[Pasted image 20261204133509.png]]

![[Pasted image 20261204133536.png]]

![[Pasted image 20261204133606.png]]

![[Pasted image 20261204133637.png]]

![[Pasted image 20261204133658.png]]




## 3-affinity && pinning

![[Pasted image 20261204134516.png]]

بتختار ال process هتعمل run على اي core بالظبط 

![[Pasted image 20261204134644.png]]

بس دي كده مشكلة كبيره لو عندي اكتر من thread في الprocess دي كلهم هي run على نفس ال core 

ليه بستخدمها ؟

هيا مهمه في الQNX اوي 

![[Pasted image 20261204134941.png]]

اي system safe بخصص اتنين core يعملوا run للحاجات ال critical 

![[Pasted image 20261204135059.png]]

ونخلي الحاجات اللي مش مهمه تتعارك على cores تانيه 

![[Pasted image 20261204135553.png]]

كل core عنده ال cache memory بتاعته فلما thread تكون شغاله على core وتروح ل core تاني هتنزل ال cache بتاعها برضوا مش context switching بس

![[Pasted image 20261204135748.png]]

الميزة في الaffinity انه مش بنقل الحاجة من الcache لو عندي مثلا 3 thread هوقف ال thread لكن مش هنقل على core تانيه 

![[Pasted image 20261204140103.png]]

انا باخد ال process واروح اعمل ليها pin على core واحد 

ده غير ال affinity في ال affinity بديها كذا core واقول ليها لفي حوليهم 

انا ممكن كذا process اعمل ليهم pin على core واحد 


![[Pasted image 20261204143452.png]]

![[Pasted image 20261204143511.png]]

الـ Thread نفسه مش لازم يفضل شغال على نفس الـ Core اللي بدأ عليه.

![[Pasted image 20261204143606.png]]

الـ Scheduler لسه عنده حرية الاختيار، لكن داخل المجموعة اللي أنت حددتها فقط.

ممكن يشغله على Core 0، وبعد شوية ينقله إلى Core 1، لكن مش مسموح له يشغله على Core 2 أو Core 3.

![[Pasted image 20261204143637.png]]

هنا الـ Scheduler مش عنده حرية إنه ينقل الـ Thread لأي Core تاني طالما التقييد ده قائم.

**يعني الـ Pinning هو حالة خاصة من الـ CPU Affinity، لما تحدد CPU واحد فقط.** والمصطلحين أحيانًا بيتم استخدامهم بنفس المعنى.

![[Pasted image 20261204143715.png]]

![[Pasted image 20261204143750.png]]

![[Pasted image 20261204143829.png]]



