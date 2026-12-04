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
