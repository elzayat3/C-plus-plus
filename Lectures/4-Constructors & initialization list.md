
---


## Lecture map 

1-[[#1-Revision]]
2-[[#2-Constructors]]
3-[[#3-initialization list]]
4-[[#4-Deconstructor]]
5-[[#5-Rules of C++]]
6-[[#6-Member Initialization]]
7-[[#7-Return multiple value]]
8-[[#8-Special Constructor Case]]

---


## 1-Revision


![[Hand-Drawn C++ Memory Notes.png]]

ال rule of thumb ليها علاقة بالembedded Linux او اي حاجة فيها OS لانه اصلا مفيش HEAP في الembedded العادي

الطبيعي انه الreference  يكون في scope تاني مش نفس الscope لانه ملوش فايدة

![[C++ Parameter Binding Rules Diagram.png]]

ال8 byte دي تدل على الreference لانه زي ما قلنا في الاول والاخر هو pointer وال4 byte تدل على الtemp متغير عادي حجز 4 byte

الهدف من كل ده انه نحسن الperformance 

## 2-Constructors


![[Pasted image 20261228072244.png]]

بيحذف ال default لما بعمل اي constructor تاني 

![[Pasted image 20261104142544.png]]

![[Pasted image 20261104142613.png]]

كده هيضرب error
![[Pasted image 20261228072430.png]]


![[Pasted image 20261104142720.png]]

دي كده مشكلة كبيرة الobject اتشال من الstack خلاص لكن لسه الm_name موجود في الheap 

![[C++ Stack and Heap Memory Diagram.png]]


![[Pasted image 20261104142936.png]]

![[Pasted image 20261104143229.png]]

لانه اتنين pointer بيشاوروا على نفس الحته في الheap 
![[Pasted image 20261104143411.png]]

دي طريقة عمل الcopy constructor 

![[Pasted image 20261104143505.png]]

كده حصلت مشكلة تانية  برضوا طيب ايه اللي حصل ؟

حصلت هنا مشكلة اسمها double delete 

![[Double Delete Pointer Diagram.png]]

طيب ليه ممنوعه حاجة شبه كده ؟

علشان ممكن يكون فيه data جديدة اتحطت ل pointer تاني مكان الحته اللي انا عملت ليها delete اول مره فلو رحت لعمل delete تاني لنفس الaddress انا كده بمسح حته حد تاني حجز فيها بعد ما انا عملت ليها delete التاني فاكر انه لسه الmemory دي بتاعته 

ازاي امنع الdouble delete ؟

هدور على address أعمله double delete اكتر من مرة براحتي والaddress ده هو الNULL

![[Pasted image 20261104144210.png]]

بس لحد دلوقت مش كفايه ال object   التاني لسه بيشاور على نفس ال memory اللي انا عملت ليها delete لانه لسه بعمل shallow copy في ال  copy constructor 

![[Whiteboard Rules_ Constructors and Heap Pointers.png]]

![[Pasted image 20261104144546.png]]

ده كدة عبارة عن R-Value والcopy بياخد L-Value

اللي انا عامله ده object on the fly 

الcopy الdefault للاسف بيعمل shallow احنا عايزين نعمل واحد بيعمل الdeep 

![[Pasted image 20261104145105.png]]

هو بيروح يشوف ايه الconstructor اللي عندك اللي بيقبل الinput ده ويعمله call 

![[Pasted image 20261104145500.png]]

ده الصح حط الnull 


![[Pasted image 20261104154621.png]]

في الحال دي حول من R-value الى L-value هو راح عمل object وحط فيه الR-Value وخد الobject ده اللي هو L-value دلوقت وحطه في الobject بتاعنا 

![[Pasted image 20261104154713.png]] 
بس كده error 

![[Pasted image 20261104155133.png]]

كده هتشتغل سواء انت L-Value او R

![[Pasted image 20261104155934.png]]

![[Pasted image 20261104160002.png]]

![[Pasted image 20261104160330.png]]

بس هنا اشتغل عادي هتلاقيه بيختصر ويعمل call for parameterize constructor  على طول 

**الخلاصة:** مش كل Rvalue معناها إن الـ Move Constructor لازم يتنفذ، لأن الـ Copy Elision ممكن يلغي الحاجة للـ Move من الأساس.

![[Pasted image 20261228075523.png]]


![[Pasted image 20261104160543.png]]

![[Pasted image 20261104160651.png]]
![[Pasted image 20261228075726.png]]

![[Pasted image 20261104161039.png]]

![[Pasted image 20261104161051.png]]

حرفيا زي بعض 

## 3-initialization list


اي member في الclass اعمله  ب initializer list

![[C++ Copy Constructor Whiteboard Guide.png]]

![[Pasted image 20261104161806.png]]

كده مش هينادي اي constructor خد بالك وانا رايح الfunction 

![[Pasted image 20261104162026.png]]

اعملهم في الinit list  بالترتيب بتاعهم في الclass

![[Pasted image 20261104162440.png]]

اعملها كده 

## 4-Deconstructor 

![[C++ Destructor Scope Explained.png]]


![[Pasted image 20261104163034.png]]

![[C++ Memory Allocation and Deletion Diagram.png]]

الobject عمره ما هيكون ليه destructor لو هو global 

الـ **Destructor (Dtor)** هيتنادى لما تعمل `delete`، مش لما الـ Pointer يخرج من الـ Scope بتاعه.

لأن فيه فرق بين عمر الـ Pointer وعمر الـ Object اللي بيشاور عليه.

الـ Destructor مرتبط بعمر الـ Object، مش بعمر الـ Pointer اللي بيشاور عليه.

## 5-Rules of C++

![[Rule of Zero Whiteboard Notes.png]]

![[Rule of Thumb_ Smart Pointers.png]]

![[Rule of Three_ Heap Member Essentials.png]]

## 6-Member Initialization

![[Pasted image 20261104164316.png]]

انا عايز اجبر اللي بكتب الكود انه ينادي بالطريقة دي 

![[C++ Notes_ Member Initializer Concept.png]]


![[Pasted image 20261104164503.png]]

![[Pasted image 20261104164604.png]]

![[Pasted image 20261104164659.png]]

![[Handwritten C++ Initializer List Diagram.png]]

الvalue هنا عبارة عن list مش قيمة وحدة بس 

![[Pasted image 20261228185035.png]]

يعني الـ `value` هنا مش قيمة واحدة، ده Object بيمثل مجموعة من القيم.

![[Pasted image 20261104164827.png]]

كده هياخد size اكبر علشان تبقى عارف بس 

![[Pasted image 20261105085406.png]]

بس اخدت حماية اكتر 

لو عايز اخش على CPP reference C بعمل :

```
CTRL + SHIFT + A
```


## 7-Return multiple value


![[C++ std__pair_ Returning Two Values.png]]

![[Pasted image 20261104171510.png]]

![[Pasted image 20261104171633.png]]


![[Pasted image 20261105085107.png]]

![[Pasted image 20261105085140.png]]

## 8-Special Constructor Case


![[Pasted image 20261105090033.png]]

ده عمل call ل parametrize constructor عادي ليه معملش call ل copy ؟

![[Copy Constructor and Rvalue Diagram.png]]

المفروض انه كان يعمل temp object يحط فيه ال ITI47 وهينادي على parameterized constructor وبعدين ياخد ال temp ده يحطه في ال  existing object بال copy ctor 

![[Class String Constructors and Assignments.png]]

دول بيتعملوا default لما بعمل class بلاقيهم موجودين على طول 

في المثال بتاعنا هينادي على الmove 

بس علشان الcompiler بيعمل optimization مش هينادي على الmove 

![[Pasted image 20261105090956.png]]

![[Pasted image 20261105091012.png]]


![[Pasted image 20261105091044.png]]


![[Constructor Deletion Rules Infographic.png]]

![[Parameterized Constructor Explained.png]]

انا هنا مش عايز انادي الdefault للname عايز انادي على الparametrize وخلاص 

![[Pasted image 20261105092606.png]]

![[Pasted image 20261105092642.png]]

![[Pasted image 20261105092944.png]]

