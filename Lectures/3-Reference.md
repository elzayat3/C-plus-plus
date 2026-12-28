
---
## Lecture Map


1-[[#1-Revision]]
2-[[#2-Deep & Shallow Copy]]
3-[[3-Reference]]
4-[[#4-L & R value]]
5-[[#5-Double Reference]]
6-[[#6-Polymorphism]]

---

## 1-Revision


![[C++ Initialization Whiteboard Notes.png]]

ابعد عن الطريقة رقم 2 علشان هيا شبه الfunction  فبلاش تعملها 

```c++
int  var(500); // implicit casting 

char x=(char)300 // explicit casting 
```

![[Pasted image 20261102201243.png]]

![[Pasted image 20261102201300.png]]

## 2-Deep & Shallow Copy 


![[Dynamic Memory Allocation_ malloc and free Runtime Flow.png]]

الmalloc بتستهلك CPU load لانها function بتتنفذ عادي 

![[Deep Copy vs Shallow Copy Pointers.png]]

في الshallow copy عندي اكتر من واحد بيشاور على نفس المكان في الmemory لو واحد منهم عمل free هتكون كارثة الباقي كله هيكون dangled pointer المشكلة في الshallow دي اسمها Data access لازم اروح احط كل الpointers دي ب NULL

الspace في الshallow برضوا  'O(1)' 


![[Pass by Value vs Pointer Infographic.png]]


اللي على الشمال دي re-entrant function انا مش محتاج احمي الscope بتاعها لانها بتعتمد على نفسها مفيش اي shared resources بين functions تانيه بمعنى مش بتعتمد على data بره الscope بتاعها 

اللي على اليمين non re-entrant function دي بتعتمد على data بره الscope بتاعها 

خد بالك مش معنى انها بتعمل read على طول انها re-entrant لانه ممكن اروح اعمل read في وقت معين وحد يقطعني ويغير القيمة اللي كنت هعمل لها read 


pass by value --> deep copy 

pass by reference --> shallow copy 

![[C Memory Allocation Infographic.png]]

الnew والdelete دي عبارة عن keyword هتكون اسرع بكتير وممكن اناديها في الglobal عادي الdelete طبعا مش هينفع استخدمها في الglobal لانه ملهاش لازمه اعمله وامسحه في الglobal ايه الفايدة  

## 3-Reference 

![[C++ References_ Aliasing Made Simple.png]]

الref بقى كانه alias للvar 

```c++
int &ref; --> error 
```

الref ده هو pointer عادي بياخد size في الmemory  بس لازم يكون initialized 

ده كده مش محتاج اعمل check انه هو NULL بس لازم اللي بيشاور عليه الref يكون exited وبيشاور على حاجة موجودة فعلا في الmemory 

اساس الref أنها تعمل الshallow copy وتتاكد انه الmemory موجودة 

الcompiler هو اللي هيعمل check ال ref دي موجودة في الmemory ولا لا

![[Valid and Invalid Reference Parameters.png]]

لو الـ Function بتستقبل `int&`، فإن `func(5)` كمان هتعمل Error، لأن الـ Non-const Reference لا تقبل قيمة مؤقتة.


![[C++ Reference to Reference Infographic.png]]

انت هنا مش هتعرف الref ده موجود فين في الmemory 

``` C++

int fun(int&ref)
{
	int*ptr=&ref;  // as we say ref is a pointer also so you can see this line as int*ptr=&(*ref)

}
```


### Reference Rules

1-reference shall bind on address exist 

2-reference is similar to pointer is takes space 

3-function passed by reference doesn't require NULL checking

4- reference shall bind on the same type of the value 

5-you can not access the ref address (alias)


## 4-L & R value

![[C++ Lvalue vs Rvalue Infographic.png]]

الR value مش بتقدر تشيل value 

الـ Lvalue مش شرط يكون ليه اسم، والـ Rvalue مش شرط يتخزن في الـ Stack؛ ممكن يكون موجود في Register أو يُستخدم مباشرة كقيمة ثابتة داخل الـ Machine Code.

![[Pasted image 20261226233821.png]]

![[Pasted image 20261226233837.png]]

![[Pasted image 20261226233851.png]]

![[Pasted image 20261226233917.png]]

الـ Lvalue مش شرط يكون ليه اسم، المهم إنه Expression بيحدد هوية الـ Object، مش مجرد قيمة ناتجة عن عملية حسابية.


## 5-Double Reference 

![[C++ Rvalue Reference Infographic.png]]


دي بتدي قيمة للR-Value ال5 هتتعمل في الstack واخلي الint &&ref يشاور عليها الref كده هتبقى L Value 

```c++

fun(const int & ref) --> L & R value 
{
}
```

![[C++ Value Categories Infographic.png]]

x-value --> exclusive value 

p-value --> pure value 


## 6-Polymorphism

![[Chalkboard Guide to Function Overloading.png]]

![[Pasted image 20261226235004.png]]

![[C++ Default Arguments Infographic.png]]

لو عملت واحده بالdefault لازم كل اللي بعدها يكون default برضوا 

أول قاعدة تحت Key Rules مش دقيقة تمامًا؛ ينفع تحدد الـ Default Arguments في الـ Function Definition أيضًا، بشرط عدم إعادة تعريف قيمة افتراضية سبق تحديدها.

![[Pasted image 20261227000501.png]]



![[Pasted image 20261227000558.png]]

### 1-Rule of 0

![[Rule 0_ Lvalues, Rvalues, and Deep Copy.png]]

عند رقم 1 ده copy وعند رقم 2 ده move 

الrule of  0 بتقلك طالما انت الmembers اللي عندك هتتعمل جوه الStack ومفيش pointers انت هتعمل rule of 0 دي ,وقتها انت مسموح ليك تعمل نوعين من الconstructor الdefault وال parameterize

لو عملت اللي عند رقم 3 هيروح يعمل اللي عند رقم 4

### 2- Rule of 3

![[Rule 3_ Shared Heap Pointer Diagram.png]]

اتنين pointer بيشاروا على نفس المكان في الheap 

![[C++ Copy Constructor Chalkboard Diagram.png]]

دي كمان مشكلة لو عمل object من الclass local لما يرجع من الfunction هيمسح اللي في الstack لكن اللي في الheap ليه موجود متعملش ليها free 


#### Rules of 3

1-Destructor --> delete pointer 
بص عند  'car~'

![[Rule 3_ Shared Heap Pointer Diagram 1.png]]

2-Copy constructor --> create new space in Heap 

```c++

car(car&ref) --> copy constructor for class car 
{
}
```

هو فيه copy معمول اصلا بس بيعمل shallow copy مش بيحجز مساحة جديدة في الheap 

3- copy assignment operator 

