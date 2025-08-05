package image.demo.Controller;
import image.demo.Model.Image;
import image.demo.Repository.ImageRepository;
import image.demo.Service.ImageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/images")
public class ImageController {
    @Autowired
   private ImageService service;

   @GetMapping("/all")
   public  List<Image> getAllImages(){
      return service.getAllImages();
   }

   @PostMapping("/save")
    public Image saveImage(@RequestBody Image img){
       System.out.println("Received image: " + img);
       return service.saveImage(img);
   }

   @DeleteMapping("/delete/{id}")
    public void deleteImageById(@PathVariable String id){
       service.deleteImageById(id);
   }
}
